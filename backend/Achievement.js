// models/Achievement.js
const AchievementSchema = {
  id: String,
  name: String,
  description: String,
  category: String, // historicos, exercicios, perfil, engajamento
  subcategory: String, // sono, calorias, workout, etc
  icon_url: String,
  active: Boolean,
  
  rule: {
    trigger: {
      event_type: String, // daily_sync, workout_completed, profile_updated
      data_source: String  // sleep_data, steps_data, workout_data
    },
    
    conditions: [{
      field: String,      // duration, quality, total_steps, etc
      operator: String,   // eq, gte, gt, lte, lt
      value: Mixed,       // pode ser número ou string (user_goal, best_record)
      value_type: String  // fixed, user_goal, best_record, last_record
    }],
    
    aggregation: {
      type: String,  // single_achievement, daily_goal, consecutive_days, total_accumulated, best_record
      count: Number, // para consecutive_days
      window: String // daily, weekly, monthly, all_time
    }
  }
};