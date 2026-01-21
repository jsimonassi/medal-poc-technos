import React, { useState } from 'react';
import { Award, ChevronDown, Info, CheckCircle, ChevronRight, ChevronLeft } from 'lucide-react';

const MedalConfigForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    subcategory: '',
    conditionType: '',
    field: '',
    operator: '',
    valueType: 'fixed',
    value: '',
    daysCount: '',
    timeWindow: 'all_time'
  });

  const [currentStep, setCurrentStep] = useState(1);

  const categories = [
    { id: 'historicos', label: 'Históricos', icon: '📊', color: 'bg-blue-500' },
    { id: 'exercicios', label: 'Exercícios', icon: '🏃', color: 'bg-green-500' },
    { id: 'perfil', label: 'Metas de Perfil', icon: '👤', color: 'bg-purple-500' },
    { id: 'engajamento', label: 'Engajamento', icon: '🔥', color: 'bg-orange-500' },
    { id: 'desafios', label: 'Desafios Mensais', icon: '🎯', color: 'bg-red-500' }
  ];

  const subcategories = {
    historicos: [
      { id: 'sono', label: 'Sono', fields: [
        { id: 'duration', label: 'Duração do Sono', type: 'number', unit: 'horas' },
        { id: 'quality', label: 'Qualidade do Sono', type: 'percentage', unit: '%' },
        { id: 'goal_met', label: 'Meta de Sono Atingida', type: 'boolean' }
      ]},
      { id: 'calorias', label: 'Calorias', fields: [
        { id: 'total', label: 'Total de Calorias', type: 'number', unit: 'kcal' },
        { id: 'goal_met', label: 'Meta de Calorias Atingida', type: 'boolean' }
      ]},
      { id: 'passos', label: 'Passos', fields: [
        { id: 'total', label: 'Total de Passos', type: 'number', unit: 'passos' },
        { id: 'goal_met', label: 'Meta de Passos Atingida', type: 'boolean' }
      ]},
      { id: 'estresse', label: 'Estresse', fields: [
        { id: 'relaxed', label: 'Estado Relaxado', type: 'boolean' }
      ]}
    ],
    exercicios: [
      { id: 'workout', label: 'Atividades', fields: [
        { id: 'completed', label: 'Exercício Completado', type: 'boolean' },
        { id: 'type', label: 'Tipo de Exercício', type: 'select', options: ['corrida', 'caminhada', 'ciclismo'] },
        { id: 'duration', label: 'Duração', type: 'number', unit: 'minutos' },
        { id: 'distance', label: 'Distância', type: 'number', unit: 'km' },
        { id: 'calories', label: 'Calorias Queimadas', type: 'number', unit: 'kcal' },
        { id: 'goal_met', label: 'Meta do Exercício Atingida', type: 'boolean' }
      ]}
    ],
    perfil: [
      { id: 'config', label: 'Configurações', fields: [
        { id: 'profile_complete', label: 'Perfil Completo', type: 'boolean' },
        { id: 'photo_added', label: 'Foto Adicionada', type: 'boolean' },
        { id: 'goals_set', label: 'Metas Definidas', type: 'boolean' },
        { id: 'device_paired', label: 'Dispositivo Pareado', type: 'boolean' }
      ]}
    ],
    engajamento: [
      { id: 'app_usage', label: 'Uso do App', fields: [
        { id: 'days_opened', label: 'Dias de Abertura do App', type: 'number', unit: 'dias' }
      ]},
      { id: 'mostradores', label: 'Mostradores', fields: [
        { id: 'count', label: 'Quantidade Enviada', type: 'number', unit: 'mostradores' },
        { id: 'custom_count', label: 'Mostradores Customizados', type: 'number', unit: 'mostradores' }
      ]}
    ]
  };

  const conditionTypes = [
    {
      id: 'single_achievement',
      label: 'Conquista Única',
      description: 'Usuário atinge uma vez',
      example: 'Realizou um exercício',
      icon: '⭐'
    },
    {
      id: 'daily_goal',
      label: 'Meta Diária',
      description: 'Meta que se repete diariamente',
      example: 'Atingiu meta de passos diário',
      icon: '📅'
    },
    {
      id: 'consecutive_days',
      label: 'Dias Consecutivos',
      description: 'Meta por X dias seguidos',
      example: 'Meta de sono por 7 dias seguidos',
      icon: '🔥'
    },
    {
      id: 'total_accumulated',
      label: 'Total Acumulado',
      description: 'Soma ao longo do tempo',
      example: 'Enviou 50 mostradores (total)',
      icon: '📈'
    },
    {
      id: 'best_record',
      label: 'Melhor Registro',
      description: 'Supera recorde pessoal',
      example: 'Sono com maior tempo',
      icon: '🏆'
    }
  ];

  const operators = [
    { id: 'eq', label: 'Igual a (=)', symbol: '=' },
    { id: 'gte', label: 'Maior ou igual (≥)', symbol: '≥' },
    { id: 'gt', label: 'Maior que (>)', symbol: '>' },
    { id: 'lte', label: 'Menor ou igual (≤)', symbol: '≤' },
    { id: 'lt', label: 'Menor que (<)', symbol: '<' }
  ];

  const valueTypes = [
    { id: 'fixed', label: 'Valor Fixo', description: 'Define um número específico' },
    { id: 'user_goal', label: 'Meta do Usuário', description: 'Usa a meta configurada pelo usuário' },
    { id: 'best_record', label: 'Melhor Registro', description: 'Compara com o melhor resultado anterior' },
    { id: 'last_record', label: 'Último Registro', description: 'Compara com o último resultado' }
  ];

  const getCurrentSubcategories = () => {
    return formData.category ? subcategories[formData.category] || [] : [];
  };

  const getCurrentFields = () => {
    if (!formData.subcategory) return [];
    const subcat = getCurrentSubcategories().find(s => s.id === formData.subcategory);
    return subcat ? subcat.fields : [];
  };

  const generateRulePreview = () => {
    if (!formData.conditionType) return null;

    const field = getCurrentFields().find(f => f.id === formData.field);
    const condition = conditionTypes.find(c => c.id === formData.conditionType);
    const operator = operators.find(o => o.id === formData.operator);
    const valueType = valueTypes.find(v => v.id === formData.valueType);

    let preview = `Quando: ${condition?.label}\n`;
    
    if (field) {
      preview += `Campo: ${field.label}\n`;
    }
    
    if (operator && (formData.value || formData.valueType !== 'fixed')) {
      preview += `Condição: ${operator.label} ${formData.valueType === 'fixed' ? formData.value : valueType?.label}\n`;
    }
    
    if (formData.conditionType === 'consecutive_days' && formData.daysCount) {
      preview += `Por ${formData.daysCount} dias consecutivos\n`;
    }
    
    if (formData.conditionType === 'total_accumulated' && formData.value) {
      preview += `Total acumulado: ${formData.value}\n`;
    }

    return preview;
  };

  const generateJSONPreview = () => {
    const field = getCurrentFields().find(f => f.id === formData.field);
    
    return {
      name: formData.name,
      description: formData.description,
      category: formData.category,
      subcategory: formData.subcategory,
      active: true,
      rule: {
        trigger: {
          event_type: formData.category === 'exercicios' ? 'workout_completed' : 'daily_sync',
          data_source: formData.subcategory
        },
        conditions: [
          {
            field: formData.field,
            operator: formData.operator,
            value: formData.valueType === 'fixed' ? formData.value : formData.valueType,
            value_type: formData.valueType
          }
        ],
        aggregation: {
          type: formData.conditionType,
          count: formData.daysCount || null,
          window: formData.timeWindow
        }
      }
    };
  };

  const renderStep = () => {
    switch(currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">1. Informações Básicas</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome da Medalha *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Ex: Atingiu meta de sono por 7 dias"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descrição
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Descreva o que o usuário precisa fazer"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categoria Principal *
              </label>
              <div className="grid grid-cols-2 gap-3">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setFormData({...formData, category: cat.id, subcategory: '', field: ''})}
                    className={`p-4 border-2 rounded-lg text-left transition-all ${
                      formData.category === cat.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-2xl mb-2">{cat.icon}</div>
                    <div className="font-medium text-gray-800">{cat.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">2. Subcategoria e Campo</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subcategoria *
              </label>
              <select
                value={formData.subcategory}
                onChange={(e) => setFormData({...formData, subcategory: e.target.value, field: ''})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Selecione...</option>
                {getCurrentSubcategories().map(sub => (
                  <option key={sub.id} value={sub.id}>{sub.label}</option>
                ))}
              </select>
            </div>

            {formData.subcategory && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Campo a Avaliar *
                </label>
                <select
                  value={formData.field}
                  onChange={(e) => setFormData({...formData, field: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Selecione...</option>
                  {getCurrentFields().map(field => (
                    <option key={field.id} value={field.id}>
                      {field.label} {field.unit && `(${field.unit})`}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">3. Tipo de Condição</h3>
            
            <div className="grid gap-3">
              {conditionTypes.map(type => (
                <button
                  key={type.id}
                  onClick={() => setFormData({...formData, conditionType: type.id})}
                  className={`p-4 border-2 rounded-lg text-left transition-all ${
                    formData.conditionType === type.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="text-2xl">{type.icon}</div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">{type.label}</div>
                      <div className="text-sm text-gray-600 mt-1">{type.description}</div>
                      <div className="text-xs text-gray-500 mt-2 italic">Ex: {type.example}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">4. Configuração da Regra</h3>
            
            {formData.conditionType !== 'best_record' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Operador *
                  </label>
                  <select
                    value={formData.operator}
                    onChange={(e) => setFormData({...formData, operator: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Selecione...</option>
                    {operators.map(op => (
                      <option key={op.id} value={op.id}>{op.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo de Valor *
                  </label>
                  <select
                    value={formData.valueType}
                    onChange={(e) => setFormData({...formData, valueType: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {valueTypes.map(vt => (
                      <option key={vt.id} value={vt.id}>{vt.label}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-1">
                    {valueTypes.find(v => v.id === formData.valueType)?.description}
                  </p>
                </div>

                {formData.valueType === 'fixed' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Valor *
                    </label>
                    <input
                      type="number"
                      value={formData.value}
                      onChange={(e) => setFormData({...formData, value: e.target.value})}
                      placeholder="Ex: 10000"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                )}
              </>
            )}

            {formData.conditionType === 'consecutive_days' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantidade de Dias Consecutivos *
                </label>
                <input
                  type="number"
                  value={formData.daysCount}
                  onChange={(e) => setFormData({...formData, daysCount: e.target.value})}
                  placeholder="Ex: 7"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            )}

            {formData.conditionType === 'total_accumulated' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Janela de Tempo
                </label>
                <select
                  value={formData.timeWindow}
                  onChange={(e) => setFormData({...formData, timeWindow: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="daily">Diário</option>
                  <option value="weekly">Semanal</option>
                  <option value="monthly">Mensal</option>
                  <option value="all_time">Todo o Período</option>
                </select>
              </div>
            )}
          </div>
        );

      case 5:
        const preview = generateRulePreview();
        const jsonPreview = generateJSONPreview();
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">5. Revisão e Confirmação</h3>
            
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
              <div className="flex items-center gap-3 mb-4">
                <Award className="text-blue-600" size={32} />
                <div>
                  <h4 className="font-semibold text-gray-800">{formData.name || 'Nova Medalha'}</h4>
                  <p className="text-sm text-gray-600">{formData.description || 'Sem descrição'}</p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Categoria:</span>
                  <span className="font-medium">
                    {categories.find(c => c.id === formData.category)?.label}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subcategoria:</span>
                  <span className="font-medium">
                    {getCurrentSubcategories().find(s => s.id === formData.subcategory)?.label}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tipo:</span>
                  <span className="font-medium">
                    {conditionTypes.find(c => c.id === formData.conditionType)?.label}
                  </span>
                </div>
              </div>

              {preview && (
                <div className="mt-4 bg-gray-800 text-green-400 rounded-lg p-4 font-mono text-xs whitespace-pre-line">
                  {preview}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                JSON da Regra (para backend):
              </label>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-xs overflow-auto max-h-64">
                {JSON.stringify(jsonPreview, null, 2)}
              </pre>
            </div>

            <div className="flex items-start gap-2 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <Info size={20} className="text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-yellow-800">
                <strong>Importante:</strong> Esta medalha será processada automaticamente pelo sistema quando os usuários sincronizarem seus dados.
              </div>
            </div>
          </div>
        );
    }
  };

  const isStepValid = () => {
    switch(currentStep) {
      case 1:
        return formData.name && formData.category;
      case 2:
        return formData.subcategory && formData.field;
      case 3:
        return formData.conditionType;
      case 4:
        if (formData.conditionType === 'best_record') return true;
        if (formData.conditionType === 'consecutive_days') {
          return formData.operator && formData.daysCount;
        }
        if (formData.valueType === 'fixed') {
          return formData.operator && formData.value;
        }
        return formData.operator;
      case 5:
        return true;
      default:
        return false;
    }
  };

  const handleSave = () => {
    const finalData = generateJSONPreview();
    console.log('Medalha salva:', finalData);
    alert('Medalha cadastrada com sucesso! Veja o console para o JSON completo.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6">
            <div className="flex items-center gap-3 text-white">
              <Award size={32} />
              <div>
                <h1 className="text-2xl font-bold">Cadastro de Medalhas</h1>
                <p className="text-blue-100 text-sm">Mormaii Smartwatches</p>
              </div>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="px-8 py-6 bg-gray-50 border-b">
            <div className="flex items-center justify-between">
              {[1, 2, 3, 4, 5].map((step, idx) => (
                <React.Fragment key={step}>
                  <div className="flex flex-col items-center">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold transition-all ${
                      step === currentStep
                        ? 'bg-blue-600 text-white'
                        : step < currentStep
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}>
                      {step < currentStep ? <CheckCircle size={20} /> : step}
                    </div>
                    <span className="text-xs mt-2 text-gray-600">
                      {step === 1 && 'Básico'}
                      {step === 2 && 'Campo'}
                      {step === 3 && 'Tipo'}
                      {step === 4 && 'Regra'}
                      {step === 5 && 'Revisão'}
                    </span>
                  </div>
                  {idx < 4 && (
                    <div className={`flex-1 h-1 mx-2 ${
                      step < currentStep ? 'bg-green-500' : 'bg-gray-200'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Form Content */}
          <div className="px-8 py-6 min-h-96">
            {renderStep()}
          </div>

          {/* Navigation Footer */}
          <div className="px-8 py-6 bg-gray-50 border-t flex justify-between">
            <button
              onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
              disabled={currentStep === 1}
              className="flex items-center gap-2 px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft size={20} />
              Voltar
            </button>
            
            {currentStep < 5 ? (
              <button
                onClick={() => setCurrentStep(currentStep + 1)}
                disabled={!isStepValid()}
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Próximo
                <ChevronRight size={20} />
              </button>
            ) : (
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
              >
                <CheckCircle size={20} />
                Salvar Medalha
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedalConfigForm;