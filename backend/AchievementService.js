class AchievementEvaluator {
  
  async evaluateUserSync(userId, syncData) {
    // 1. Identifica qual tipo de dado foi sincronizado
    const dataSource = this.identifyDataSource(syncData);
    
    // 2. Busca apenas as medalhas ativas desse tipo
    const achievements = await Achievement.find({
      active: true,
      'rule.trigger.data_source': dataSource
    });
    
    // 3. Avalia cada medalha
    const earnedAchievements = [];
    
    for (const achievement of achievements) {
      const earned = await this.evaluateRule(userId, achievement, syncData);
      if (earned) {
        earnedAchievements.push(achievement);
        await this.grantAchievement(userId, achievement.id);
      }
    }
    
    return earnedAchievements;
  }
  
  async evaluateRule(userId, achievement, syncData) {
    const { rule } = achievement;
    
    // Verifica se usuário já tem a medalha
    const hasAchievement = await UserAchievement.exists({
      userId,
      achievementId: achievement.id
    });
    
    if (hasAchievement) return false;
    
    // Avalia baseado no tipo de agregação
    switch (rule.aggregation.type) {
      case 'single_achievement':
        return this.evaluateSingleAchievement(userId, rule, syncData);
      
      case 'daily_goal':
        return this.evaluateDailyGoal(userId, rule, syncData);
      
      case 'consecutive_days':
        return this.evaluateConsecutiveDays(userId, rule);
      
      case 'total_accumulated':
        return this.evaluateTotalAccumulated(userId, rule);
      
      case 'best_record':
        return this.evaluateBestRecord(userId, rule, syncData);
    }
  }
  
  async evaluateConsecutiveDays(userId, rule) {
    const { conditions, aggregation } = rule;
    const requiredDays = aggregation.count;
    
    // Busca os últimos N dias de dados do usuário
    const recentData = await this.getUserRecentData(
      userId,
      rule.trigger.data_source,
      requiredDays
    );
    
    // Verifica se todos os dias atendem a condição
    let consecutiveCount = 0;
    
    for (let i = 0; i < recentData.length; i++) {
      const dayData = recentData[i];
      const meetsCondition = this.evaluateConditions(dayData, conditions);
      
      if (meetsCondition) {
        consecutiveCount++;
      } else {
        consecutiveCount = 0; // Reseta se quebrar a sequência
      }
      
      if (consecutiveCount >= requiredDays) {
        return true;
      }
    }
    
    return false;
  }
  
  async evaluateTotalAccumulated(userId, rule) {
    const { conditions, aggregation } = rule;
    const field = conditions[0].field;
    const operator = conditions[0].operator;
    const targetValue = conditions[0].value;
    
    // Cria query de agregação MongoDB
    const pipeline = [
      { $match: { userId } },
      {
        $group: {
          _id: null,
          total: { $sum: `$${field}` }
        }
      }
    ];
    
    const result = await SyncData.aggregate(pipeline);
    const totalValue = result[0]?.total || 0;
    
    return this.compareValues(totalValue, operator, targetValue);
  }
  
  evaluateConditions(data, conditions) {
    return conditions.every(condition => {
      const fieldValue = data[condition.field];
      let compareValue = condition.value;
      
      // Resolve valores dinâmicos
      if (condition.value_type === 'user_goal') {
        compareValue = data.user_goal || data[`${condition.field}_goal`];
      } else if (condition.value_type === 'best_record') {
        // Busca o melhor registro histórico do usuário
        compareValue = this.getUserBestRecord(data.userId, condition.field);
      }
      
      return this.compareValues(fieldValue, condition.operator, compareValue);
    });
  }
  
  compareValues(value, operator, target) {
    switch (operator) {
      case 'eq': return value === target;
      case 'gte': return value >= target;
      case 'gt': return value > target;
      case 'lte': return value <= target;
      case 'lt': return value < target;
      default: return false;
    }
  }
}