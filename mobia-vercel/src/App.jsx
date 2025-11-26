import React, { useState, useRef, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Car, TrendingUp, DollarSign, Send, ShoppingCart, Heart, Phone, Mail, Brain, Sparkles, Calculator, Percent, Check, CreditCard, Banknote, Calendar, Plus, Edit3, Trash2, X, Save, Search, Filter, User, Users, MapPin, Star, Target, ChevronRight, AlertCircle } from 'lucide-react';

// ============================================================================
// DADOS INICIAIS
// ============================================================================

const dadosIniciais = {
  macro: {
    selic: { valor: 10.75, variacao: -0.25, tendencia: 'queda' },
    ipca: { valor: 4.23, acumulado12m: 4.87 },
    taxaFinanciamento: { media: 1.49 }
  },

  inventarioInicial: [
    { id: 'V001', modelo: 'HB20', marca: 'Hyundai', ano: 2018, cor: 'Branco', km: 96756, categoria: 'popular', diasPatio: 28, precoAtual: 30426, valorCompra: 24926, fipe: 33901, demanda: 'alta' },
    { id: 'V002', modelo: 'Onix', marca: 'Chevrolet', ano: 2022, cor: 'Preto', km: 29008, categoria: 'popular', diasPatio: 61, precoAtual: 57393, valorCompra: 49295, fipe: 58080, demanda: 'media' },
    { id: 'V003', modelo: 'Ka', marca: 'Ford', ano: 2019, cor: 'Branco', km: 85180, categoria: 'popular', diasPatio: 42, precoAtual: 35933, valorCompra: 30911, fipe: 35885, demanda: 'baixa' },
    { id: 'V004', modelo: 'Compass', marca: 'Jeep', ano: 2021, cor: 'Cinza', km: 45000, categoria: 'suv', diasPatio: 95, precoAtual: 142000, valorCompra: 126350, fipe: 148500, demanda: 'media' },
    { id: 'V005', modelo: 'Corolla', marca: 'Toyota', ano: 2020, cor: 'Prata', km: 52000, categoria: 'medio', diasPatio: 15, precoAtual: 98500, valorCompra: 83220, fipe: 102000, demanda: 'alta' },
    { id: 'V006', modelo: 'T-Cross', marca: 'Volkswagen', ano: 2023, cor: 'Branco', km: 18000, categoria: 'suv', diasPatio: 8, precoAtual: 128000, valorCompra: 107350, fipe: 132500, demanda: 'alta' },
    { id: 'V007', modelo: 'Civic', marca: 'Honda', ano: 2019, cor: 'Preto', km: 78000, categoria: 'medio', diasPatio: 102, precoAtual: 92000, valorCompra: 82750, fipe: 96800, demanda: 'baixa' },
    { id: 'V008', modelo: 'Gol', marca: 'Volkswagen', ano: 2020, cor: 'Vermelho', km: 41284, categoria: 'popular', diasPatio: 32, precoAtual: 42884, valorCompra: 38726, fipe: 44295, demanda: 'media' },
  ],

  clientesInicial: [
    { id: 'CLI001', nome: 'Carlos Mendes', idade: 42, renda: 12500, scoreCredito: 780, preferencia: 'suv', formaPagamento: 'financiado', cidade: 'São Paulo', telefone: '(11) 98765-4321', email: 'carlos.m@email.com', recorrente: false, ultimaCompra: null },
    { id: 'CLI002', nome: 'Ana Beatriz', idade: 35, renda: 8500, scoreCredito: 720, preferencia: 'medio', formaPagamento: 'financiado', cidade: 'Campinas', telefone: '(19) 99876-5432', email: 'ana.b@email.com', recorrente: true, ultimaCompra: 'Civic 2018' },
    { id: 'CLI003', nome: 'Roberto Lima', idade: 28, renda: 4500, scoreCredito: 650, preferencia: 'popular', formaPagamento: 'financiado', cidade: 'Guarulhos', telefone: '(11) 97654-3210', email: 'roberto.l@email.com', recorrente: false, ultimaCompra: null },
  ],

  vendasMensais: [
    { mes: 'Jan', vendas: 18 }, { mes: 'Fev', vendas: 15 }, { mes: 'Mar', vendas: 22 }, { mes: 'Abr', vendas: 19 },
    { mes: 'Mai', vendas: 24 }, { mes: 'Jun', vendas: 21 }, { mes: 'Jul', vendas: 26 }, { mes: 'Ago', vendas: 23 },
  ],

  marcasModelos: {
    'Chevrolet': ['Onix', 'Onix Plus', 'Tracker', 'S10', 'Spin', 'Cruze'],
    'Volkswagen': ['Gol', 'Polo', 'T-Cross', 'Nivus', 'Virtus', 'Tiguan', 'Taos'],
    'Fiat': ['Argo', 'Mobi', 'Strada', 'Toro', 'Pulse', 'Fastback', 'Cronos'],
    'Hyundai': ['HB20', 'HB20S', 'Creta', 'Tucson', 'Santa Fe'],
    'Toyota': ['Corolla', 'Corolla Cross', 'Yaris', 'Hilux', 'SW4', 'RAV4'],
    'Honda': ['Civic', 'City', 'HR-V', 'CR-V', 'Fit'],
    'Jeep': ['Renegade', 'Compass', 'Commander', 'Wrangler'],
    'Ford': ['Ka', 'EcoSport', 'Ranger', 'Territory', 'Bronco'],
    'Renault': ['Kwid', 'Sandero', 'Logan', 'Duster', 'Captur', 'Oroch'],
    'Nissan': ['Kicks', 'Versa', 'Sentra', 'Frontier'],
  },

  cores: ['Branco', 'Preto', 'Prata', 'Cinza', 'Vermelho', 'Azul', 'Marrom', 'Bege', 'Verde'],
  cidades: ['São Paulo', 'Campinas', 'Guarulhos', 'São Bernardo', 'Santo André', 'Osasco', 'Sorocaba', 'Ribeirão Preto', 'Santos', 'Jundiaí', 'Outra']
};

// ============================================================================
// ALGORITMOS
// ============================================================================

const getStatus = (dias) => dias > 90 ? 'Crítico' : dias > 60 ? 'Atenção' : dias > 30 ? 'Normal' : 'Novo';

const calcularMatchClienteVeiculo = (cliente, veiculo, macro) => {
  let score = 0;
  let fatores = [];
  let alertas = [];

  // 1. Categoria preferida (30 pts)
  if (cliente.preferencia === veiculo.categoria) {
    score += 30;
    fatores.push({ f: 'Categoria ideal', v: 30, tipo: 'positivo' });
  } else if (
    (cliente.preferencia === 'popular' && veiculo.categoria === 'medio') ||
    (cliente.preferencia === 'medio' && veiculo.categoria === 'suv')
  ) {
    score += 15;
    fatores.push({ f: 'Upgrade potencial', v: 15, tipo: 'neutro' });
  }

  // 2. Capacidade financeira (35 pts)
  const parcelaMaxima = cliente.renda * 0.30; // 30% da renda
  const parcelaEstimada = veiculo.precoAtual * 0.025; // ~2.5% do valor
  const comprometimento = (parcelaEstimada / cliente.renda) * 100;

  if (comprometimento <= 20) {
    score += 35;
    fatores.push({ f: 'Parcela confortável', v: 35, tipo: 'positivo', detalhe: `${comprometimento.toFixed(0)}% da renda` });
  } else if (comprometimento <= 30) {
    score += 25;
    fatores.push({ f: 'Parcela adequada', v: 25, tipo: 'positivo', detalhe: `${comprometimento.toFixed(0)}% da renda` });
  } else if (comprometimento <= 40) {
    score += 10;
    fatores.push({ f: 'Parcela no limite', v: 10, tipo: 'alerta', detalhe: `${comprometimento.toFixed(0)}% da renda` });
    alertas.push('Comprometimento de renda alto');
  } else {
    alertas.push('Parcela acima do recomendado');
  }

  // 3. Score de crédito (20 pts)
  if (cliente.scoreCredito >= 750) {
    score += 20;
    fatores.push({ f: 'Crédito excelente', v: 20, tipo: 'positivo' });
  } else if (cliente.scoreCredito >= 650) {
    score += 15;
    fatores.push({ f: 'Crédito bom', v: 15, tipo: 'positivo' });
  } else if (cliente.scoreCredito >= 550) {
    score += 8;
    fatores.push({ f: 'Crédito regular', v: 8, tipo: 'neutro' });
  } else {
    alertas.push('Score de crédito baixo - pode dificultar financiamento');
  }

  // 4. Recorrência (10 pts)
  if (cliente.recorrente) {
    score += 10;
    fatores.push({ f: 'Cliente fiel', v: 10, tipo: 'positivo' });
  }

  // 5. Bônus urgência veículo (5 pts)
  if (veiculo.diasPatio > 60) {
    score += 5;
    fatores.push({ f: 'Margem de negociação', v: 5, tipo: 'oportunidade' });
  }

  // Calcular preços sugeridos
  const descontoVista = veiculo.diasPatio > 60 ? 5 : veiculo.diasPatio > 30 ? 4 : 3;
  const ajusteDemanda = veiculo.demanda === 'alta' ? 0 : veiculo.demanda === 'baixa' ? -3 : -1;
  
  const precoFinanciado = Math.round(veiculo.fipe * (1 + ajusteDemanda / 100));
  const precoVista = Math.round(precoFinanciado * (1 - descontoVista / 100));

  // Simulação de financiamento personalizada
  const taxaMensal = macro.taxaFinanciamento.media / 100;
  const simularParcela = (valor, entrada, meses) => {
    const financiado = valor - entrada;
    return Math.round(financiado * (taxaMensal * Math.pow(1 + taxaMensal, meses)) / (Math.pow(1 + taxaMensal, meses) - 1));
  };

  const entradasSugeridas = [0.20, 0.30, 0.40].map(pct => {
    const valorEntrada = Math.round(precoFinanciado * pct);
    const parcela48 = simularParcela(precoFinanciado, valorEntrada, 48);
    const parcela60 = simularParcela(precoFinanciado, valorEntrada, 60);
    const comprometimento48 = (parcela48 / cliente.renda * 100).toFixed(1);
    const comprometimento60 = (parcela60 / cliente.renda * 100).toFixed(1);
    return {
      percentual: pct * 100,
      valorEntrada,
      parcela48,
      parcela60,
      comprometimento48,
      comprometimento60,
      viavel48: parseFloat(comprometimento48) <= 30,
      viavel60: parseFloat(comprometimento60) <= 30
    };
  });

  // Encontrar melhor opção de financiamento
  const melhorOpcao = entradasSugeridas.find(e => e.viavel48) || entradasSugeridas.find(e => e.viavel60);

  return {
    score: Math.min(score, 100),
    fatores,
    alertas,
    precos: {
      vista: precoVista,
      financiado: precoFinanciado,
      descontoVista,
      economia: precoFinanciado - precoVista
    },
    financiamento: {
      opcoes: entradasSugeridas,
      melhorOpcao,
      parcelaMaxima: Math.round(parcelaMaxima)
    }
  };
};

const gerarSugestoesParaCliente = (cliente, inventario, macro) => {
  return inventario
    .map(veiculo => ({
      veiculo,
      ...calcularMatchClienteVeiculo(cliente, veiculo, macro)
    }))
    .filter(m => m.score >= 30) // Só mostrar matches relevantes
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
};

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================

export default function MobIA() {
  const [tab, setTab] = useState('dashboard');
  const [inventario, setInventario] = useState(dadosIniciais.inventarioInicial);
  const [clientes, setClientes] = useState(dadosIniciais.clientesInicial);
  
  // Estados de veículos
  const [showModalVeiculo, setShowModalVeiculo] = useState(false);
  const [editandoVeiculo, setEditandoVeiculo] = useState(null);
  const [formVeiculo, setFormVeiculo] = useState({ marca: '', modelo: '', ano: 2023, cor: 'Branco', km: 0, categoria: 'popular', valorCompra: 0, precoAtual: 0, fipe: 0, demanda: 'media' });
  
  // Estados de clientes
  const [showModalCliente, setShowModalCliente] = useState(false);
  const [editandoCliente, setEditandoCliente] = useState(null);
  const [formCliente, setFormCliente] = useState({ nome: '', idade: 30, renda: 5000, scoreCredito: 700, preferencia: 'popular', formaPagamento: 'financiado', cidade: 'São Paulo', telefone: '', email: '', recorrente: false, ultimaCompra: '' });
  const [clienteSelecionado, setClienteSelecionado] = useState(null);
  const [sugestoesCliente, setSugestoesCliente] = useState([]);
  
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [deleteType, setDeleteType] = useState(null);
  const [buscaCliente, setBuscaCliente] = useState('');

  const [chat, setChat] = useState([{ id: 1, tipo: 'bot', txt: '🚗 Olá! Agora você pode cadastrar clientes e ver sugestões automáticas de veículos!' }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => { chatRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [chat]);

  // Quando seleciona um cliente, gera sugestões
  useEffect(() => {
    if (clienteSelecionado) {
      const sugestoes = gerarSugestoesParaCliente(clienteSelecionado, inventario, dadosIniciais.macro);
      setSugestoesCliente(sugestoes);
    }
  }, [clienteSelecionado, inventario]);

  // KPIs
  const totalEstoque = inventario.length;
  const valorTotal = inventario.reduce((sum, v) => sum + v.precoAtual, 0);
  const totalClientes = clientes.length;
  const clientesRecorrentes = clientes.filter(c => c.recorrente).length;

  // Funções CRUD Veículos
  const gerarIdVeiculo = () => 'V' + String(Date.now()).slice(-6);
  const abrirModalNovoVeiculo = () => { setEditandoVeiculo(null); setFormVeiculo({ marca: '', modelo: '', ano: 2023, cor: 'Branco', km: 0, categoria: 'popular', valorCompra: 0, precoAtual: 0, fipe: 0, demanda: 'media' }); setShowModalVeiculo(true); };
  const abrirModalEditarVeiculo = (v) => { setEditandoVeiculo(v.id); setFormVeiculo({ ...v }); setShowModalVeiculo(true); };
  const salvarVeiculo = () => {
    if (!formVeiculo.marca || !formVeiculo.modelo) { alert('Preencha Marca e Modelo'); return; }
    if (editandoVeiculo) { setInventario(inv => inv.map(v => v.id === editandoVeiculo ? { ...formVeiculo, id: editandoVeiculo } : v)); }
    else { setInventario(inv => [...inv, { ...formVeiculo, id: gerarIdVeiculo(), diasPatio: 0 }]); }
    setShowModalVeiculo(false);
  };

  // Funções CRUD Clientes
  const gerarIdCliente = () => 'CLI' + String(Date.now()).slice(-6);
  const abrirModalNovoCliente = () => { setEditandoCliente(null); setFormCliente({ nome: '', idade: 30, renda: 5000, scoreCredito: 700, preferencia: 'popular', formaPagamento: 'financiado', cidade: 'São Paulo', telefone: '', email: '', recorrente: false, ultimaCompra: '' }); setShowModalCliente(true); };
  const abrirModalEditarCliente = (c) => { setEditandoCliente(c.id); setFormCliente({ ...c }); setShowModalCliente(true); };
  const salvarCliente = () => {
    if (!formCliente.nome || !formCliente.renda) { alert('Preencha Nome e Renda'); return; }
    let novoCliente;
    if (editandoCliente) {
      setClientes(cls => cls.map(c => c.id === editandoCliente ? { ...formCliente, id: editandoCliente } : c));
      novoCliente = { ...formCliente, id: editandoCliente };
    } else {
      novoCliente = { ...formCliente, id: gerarIdCliente() };
      setClientes(cls => [...cls, novoCliente]);
    }
    setShowModalCliente(false);
    // Selecionar cliente e mostrar sugestões
    setClienteSelecionado(novoCliente);
    setTab('clientes');
  };

  const excluirItem = () => {
    if (deleteType === 'veiculo') { setInventario(inv => inv.filter(v => v.id !== confirmDelete)); }
    else if (deleteType === 'cliente') { setClientes(cls => cls.filter(c => c.id !== confirmDelete)); if (clienteSelecionado?.id === confirmDelete) setClienteSelecionado(null); }
    setConfirmDelete(null); setDeleteType(null);
  };

  const clientesFiltrados = clientes.filter(c => c.nome.toLowerCase().includes(buscaCliente.toLowerCase()));

  const TabBtn = ({ id, label, icon, badge }) => (
    <button onClick={() => setTab(id)} className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition-all relative ${tab === id ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>
      <span>{icon}</span><span className="hidden sm:inline text-sm">{label}</span>
      {badge > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{badge}</span>}
    </button>
  );

  const ScoreBar = ({ score }) => (
    <div className="flex items-center space-x-2">
      <div className="flex-1 bg-slate-700 rounded-full h-2">
        <div className={`h-2 rounded-full transition-all ${score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-blue-500' : score >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${score}%` }}></div>
      </div>
      <span className={`text-sm font-bold ${score >= 80 ? 'text-green-400' : score >= 60 ? 'text-blue-400' : score >= 40 ? 'text-yellow-400' : 'text-red-400'}`}>{score}%</span>
    </div>
  );

  // Modal Cliente
  const ModalCliente = () => (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-4 border-b border-slate-700 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-100 flex items-center">
            {editandoCliente ? <Edit3 className="w-5 h-5 mr-2 text-blue-400" /> : <Plus className="w-5 h-5 mr-2 text-green-400" />}
            {editandoCliente ? 'Editar Cliente' : 'Novo Cliente'}
          </h2>
          <button onClick={() => setShowModalCliente(false)} className="p-1 hover:bg-slate-700 rounded"><X className="w-5 h-5 text-slate-400" /></button>
        </div>
        
        <div className="p-4 space-y-4">
          {/* Dados Pessoais */}
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm text-slate-300 mb-1">Nome Completo *</label>
              <input type="text" value={formCliente.nome} onChange={e => setFormCliente({ ...formCliente, nome: e.target.value })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" placeholder="Ex: João Silva" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Idade</label>
              <input type="number" min="18" max="99" value={formCliente.idade} onChange={e => setFormCliente({ ...formCliente, idade: parseInt(e.target.value) || 30 })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" />
            </div>
          </div>

          {/* Contato */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Telefone</label>
              <input type="text" value={formCliente.telefone} onChange={e => setFormCliente({ ...formCliente, telefone: e.target.value })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" placeholder="(11) 99999-9999" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Email</label>
              <input type="email" value={formCliente.email} onChange={e => setFormCliente({ ...formCliente, email: e.target.value })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" placeholder="email@exemplo.com" />
            </div>
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-1">Cidade</label>
            <select value={formCliente.cidade} onChange={e => setFormCliente({ ...formCliente, cidade: e.target.value })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100">
              {dadosIniciais.cidades.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Dados Financeiros */}
          <div className="bg-green-900/20 border border-green-700 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-green-300 mb-3 flex items-center"><DollarSign className="w-4 h-4 mr-1" />Perfil Financeiro</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Renda Mensal *</label>
                <input type="number" min="1000" value={formCliente.renda} onChange={e => setFormCliente({ ...formCliente, renda: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" placeholder="5000" />
                <p className="text-xs text-slate-400 mt-1">Parcela máxima sugerida: R$ {Math.round(formCliente.renda * 0.30).toLocaleString()}</p>
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Score de Crédito</label>
                <input type="number" min="300" max="900" value={formCliente.scoreCredito} onChange={e => setFormCliente({ ...formCliente, scoreCredito: parseInt(e.target.value) || 700 })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" />
                <p className={`text-xs mt-1 ${formCliente.scoreCredito >= 700 ? 'text-green-400' : formCliente.scoreCredito >= 550 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {formCliente.scoreCredito >= 700 ? '✓ Excelente' : formCliente.scoreCredito >= 550 ? '⚠ Regular' : '✗ Baixo'}
                </p>
              </div>
            </div>
          </div>

          {/* Preferências */}
          <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-blue-300 mb-3 flex items-center"><Heart className="w-4 h-4 mr-1" />Preferências</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Categoria Preferida</label>
                <select value={formCliente.preferencia} onChange={e => setFormCliente({ ...formCliente, preferencia: e.target.value })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100">
                  <option value="popular">🚗 Popular (até R$ 60k)</option>
                  <option value="medio">🚙 Médio (R$ 60-100k)</option>
                  <option value="suv">🚐 SUV (R$ 80-150k)</option>
                  <option value="premium">🏎️ Premium (+R$ 150k)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Forma de Pagamento</label>
                <select value={formCliente.formaPagamento} onChange={e => setFormCliente({ ...formCliente, formaPagamento: e.target.value })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100">
                  <option value="vista">💵 À Vista</option>
                  <option value="financiado">💳 Financiado</option>
                </select>
              </div>
            </div>
          </div>

          {/* Histórico */}
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" checked={formCliente.recorrente} onChange={e => setFormCliente({ ...formCliente, recorrente: e.target.checked })} className="w-4 h-4 rounded border-slate-600 bg-slate-700 text-orange-500" />
              <span className="text-sm text-slate-300">Cliente recorrente</span>
            </label>
            {formCliente.recorrente && (
              <input type="text" value={formCliente.ultimaCompra} onChange={e => setFormCliente({ ...formCliente, ultimaCompra: e.target.value })} className="flex-1 px-3 py-1 bg-slate-700 border border-slate-600 rounded text-slate-100 text-sm" placeholder="Última compra (ex: Civic 2019)" />
            )}
          </div>
        </div>

        <div className="p-4 border-t border-slate-700 flex justify-end space-x-3">
          <button onClick={() => setShowModalCliente(false)} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg text-sm">Cancelar</button>
          <button onClick={salvarCliente} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium flex items-center">
            <Save className="w-4 h-4 mr-2" />{editandoCliente ? 'Salvar' : 'Cadastrar e Ver Sugestões'}
          </button>
        </div>
      </div>
    </div>
  );

  // Modal Veículo (simplificado)
  const ModalVeiculo = () => (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-xl max-h-[90vh] overflow-y-auto">
        <div className="p-4 border-b border-slate-700 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-100">{editandoVeiculo ? 'Editar Veículo' : 'Novo Veículo'}</h2>
          <button onClick={() => setShowModalVeiculo(false)} className="p-1 hover:bg-slate-700 rounded"><X className="w-5 h-5 text-slate-400" /></button>
        </div>
        <div className="p-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Marca</label>
              <select value={formVeiculo.marca} onChange={e => setFormVeiculo({ ...formVeiculo, marca: e.target.value, modelo: '' })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100">
                <option value="">Selecione...</option>
                {Object.keys(dadosIniciais.marcasModelos).map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Modelo</label>
              <select value={formVeiculo.modelo} onChange={e => setFormVeiculo({ ...formVeiculo, modelo: e.target.value })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" disabled={!formVeiculo.marca}>
                <option value="">Selecione...</option>
                {formVeiculo.marca && dadosIniciais.marcasModelos[formVeiculo.marca]?.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div><label className="block text-sm text-slate-300 mb-1">Ano</label><input type="number" value={formVeiculo.ano} onChange={e => setFormVeiculo({ ...formVeiculo, ano: parseInt(e.target.value) })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Km</label><input type="number" value={formVeiculo.km} onChange={e => setFormVeiculo({ ...formVeiculo, km: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Categoria</label><select value={formVeiculo.categoria} onChange={e => setFormVeiculo({ ...formVeiculo, categoria: e.target.value })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100"><option value="popular">Popular</option><option value="medio">Médio</option><option value="suv">SUV</option><option value="premium">Premium</option></select></div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div><label className="block text-sm text-slate-300 mb-1">Compra</label><input type="number" value={formVeiculo.valorCompra} onChange={e => setFormVeiculo({ ...formVeiculo, valorCompra: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Preço</label><input type="number" value={formVeiculo.precoAtual} onChange={e => setFormVeiculo({ ...formVeiculo, precoAtual: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" /></div>
            <div><label className="block text-sm text-slate-300 mb-1">Fipe</label><input type="number" value={formVeiculo.fipe} onChange={e => setFormVeiculo({ ...formVeiculo, fipe: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100" /></div>
          </div>
        </div>
        <div className="p-4 border-t border-slate-700 flex justify-end space-x-3">
          <button onClick={() => setShowModalVeiculo(false)} className="px-4 py-2 bg-slate-700 text-slate-300 rounded-lg text-sm">Cancelar</button>
          <button onClick={salvarVeiculo} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium flex items-center"><Save className="w-4 h-4 mr-2" />Salvar</button>
        </div>
      </div>
    </div>
  );

  // Modal Confirmação
  const ConfirmDeleteModal = () => (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl border border-red-700 p-6 max-w-sm">
        <h3 className="text-lg font-bold text-slate-100 mb-2">Confirmar Exclusão?</h3>
        <p className="text-slate-400 text-sm mb-4">Esta ação não pode ser desfeita.</p>
        <div className="flex justify-end space-x-3">
          <button onClick={() => { setConfirmDelete(null); setDeleteType(null); }} className="px-4 py-2 bg-slate-700 text-slate-300 rounded-lg text-sm">Cancelar</button>
          <button onClick={excluirItem} className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium flex items-center"><Trash2 className="w-4 h-4 mr-2" />Excluir</button>
        </div>
      </div>
    </div>
  );

  // Dashboard
  const Dashboard = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/30 border border-blue-700 rounded-xl p-3"><p className="text-slate-400 text-xs">Veículos</p><p className="text-xl font-bold text-blue-400">{totalEstoque}</p></div>
        <div className="bg-gradient-to-br from-green-900/30 to-green-800/30 border border-green-700 rounded-xl p-3"><p className="text-slate-400 text-xs">Valor Estoque</p><p className="text-xl font-bold text-green-400">R$ {(valorTotal/1000000).toFixed(1)}M</p></div>
        <div className="bg-gradient-to-br from-purple-900/30 to-purple-800/30 border border-purple-700 rounded-xl p-3"><p className="text-slate-400 text-xs">Clientes</p><p className="text-xl font-bold text-purple-400">{totalClientes}</p></div>
        <div className="bg-gradient-to-br from-pink-900/30 to-pink-800/30 border border-pink-700 rounded-xl p-3"><p className="text-slate-400 text-xs">Recorrentes</p><p className="text-xl font-bold text-pink-400">{clientesRecorrentes}</p></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
          <h3 className="text-sm font-semibold text-slate-100 mb-3">📊 Vendas Mensais</h3>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={dadosIniciais.vendasMensais}>
              <defs><linearGradient id="cv" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#F97316" stopOpacity={0.4}/><stop offset="95%" stopColor="#F97316" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="mes" stroke="#9CA3AF" fontSize={10} />
              <YAxis stroke="#9CA3AF" fontSize={10} />
              <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', fontSize: '11px' }} />
              <Area type="monotone" dataKey="vendas" stroke="#F97316" fill="url(#cv)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-100">👥 Últimos Clientes</h3>
            <button onClick={() => setTab('clientes')} className="text-xs text-orange-400 hover:text-orange-300">Ver todos →</button>
          </div>
          <div className="space-y-2">
            {clientes.slice(-3).reverse().map(c => (
              <div key={c.id} className="flex items-center justify-between p-2 bg-slate-700/30 rounded cursor-pointer hover:bg-slate-700/50" onClick={() => { setClienteSelecionado(c); setTab('clientes'); }}>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-purple-900/50 rounded-full flex items-center justify-center"><User className="w-4 h-4 text-purple-400" /></div>
                  <div><p className="text-slate-100 text-sm font-medium">{c.nome}</p><p className="text-xs text-slate-400">{c.preferencia} • R$ {c.renda.toLocaleString()}</p></div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // ABA CLIENTES (COM SUGESTÕES)
  const Clientes = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-gradient-to-br from-purple-900/30 to-purple-800/30 border border-purple-700 rounded-xl p-3"><p className="text-slate-400 text-xs">Total Clientes</p><p className="text-xl font-bold text-purple-400">{totalClientes}</p></div>
        <div className="bg-gradient-to-br from-green-900/30 to-green-800/30 border border-green-700 rounded-xl p-3"><p className="text-slate-400 text-xs">Recorrentes</p><p className="text-xl font-bold text-green-400">{clientesRecorrentes}</p></div>
        <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/30 border border-blue-700 rounded-xl p-3"><p className="text-slate-400 text-xs">Ticket Médio</p><p className="text-xl font-bold text-blue-400">R$ {Math.round(clientes.reduce((s, c) => s + c.renda * 12, 0) / totalClientes / 1000)}k</p></div>
        <div className="bg-gradient-to-br from-orange-900/30 to-orange-800/30 border border-orange-700 rounded-xl p-3"><p className="text-slate-400 text-xs">Veículos</p><p className="text-xl font-bold text-orange-400">{totalEstoque}</p></div>
      </div>

      {/* Toolbar */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-3 flex flex-wrap items-center gap-3">
        <button onClick={abrirModalNovoCliente} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium flex items-center">
          <Plus className="w-4 h-4 mr-2" />Novo Cliente
        </button>
        <div className="flex-1 min-w-[200px]">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={buscaCliente} onChange={e => setBuscaCliente(e.target.value)} placeholder="Buscar cliente..." className="w-full pl-9 pr-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100 text-sm" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Lista de Clientes */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-4 lg:col-span-1">
          <h3 className="text-sm font-semibold text-slate-100 mb-3 flex items-center"><Users className="w-4 h-4 mr-2 text-purple-400" />Clientes ({clientesFiltrados.length})</h3>
          <div className="space-y-2 max-h-[500px] overflow-y-auto">
            {clientesFiltrados.map(c => (
              <div key={c.id} onClick={() => setClienteSelecionado(c)} className={`p-3 rounded-lg border cursor-pointer transition-all ${clienteSelecionado?.id === c.id ? 'bg-purple-900/30 border-purple-500' : 'bg-slate-700/30 border-slate-600 hover:border-slate-500'}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-100 font-medium text-sm">{c.nome}</p>
                    <p className="text-xs text-slate-400">{c.cidade} • {c.idade} anos</p>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={(e) => { e.stopPropagation(); abrirModalEditarCliente(c); }} className="p-1 bg-blue-900/30 hover:bg-blue-900/50 rounded text-blue-300"><Edit3 className="w-3 h-3" /></button>
                    <button onClick={(e) => { e.stopPropagation(); setConfirmDelete(c.id); setDeleteType('cliente'); }} className="p-1 bg-red-900/30 hover:bg-red-900/50 rounded text-red-300"><Trash2 className="w-3 h-3" /></button>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="text-green-400">R$ {c.renda.toLocaleString()}/mês</span>
                  <span className={`px-1.5 py-0.5 rounded ${c.scoreCredito >= 700 ? 'bg-green-900/50 text-green-300' : 'bg-yellow-900/50 text-yellow-300'}`}>Score {c.scoreCredito}</span>
                </div>
              </div>
            ))}
            {clientesFiltrados.length === 0 && <p className="text-center text-slate-500 py-8">Nenhum cliente encontrado</p>}
          </div>
        </div>

        {/* Sugestões de Veículos */}
        <div className="lg:col-span-2 space-y-4">
          {clienteSelecionado ? (
            <>
              {/* Card do Cliente */}
              <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-700 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-purple-800 rounded-full flex items-center justify-center"><User className="w-6 h-6 text-purple-300" /></div>
                    <div>
                      <h2 className="text-lg font-bold text-slate-100">{clienteSelecionado.nome}</h2>
                      <p className="text-sm text-slate-400">{clienteSelecionado.cidade} • {clienteSelecionado.telefone}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-green-400 font-bold">R$ {clienteSelecionado.renda.toLocaleString()}/mês</p>
                    <p className="text-xs text-slate-400">Parcela máx: R$ {Math.round(clienteSelecionado.renda * 0.30).toLocaleString()}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300 capitalize">🎯 {clienteSelecionado.preferencia}</span>
                  <span className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">{clienteSelecionado.formaPagamento === 'vista' ? '💵 À Vista' : '💳 Financiado'}</span>
                  <span className={`px-2 py-1 rounded text-xs ${clienteSelecionado.scoreCredito >= 700 ? 'bg-green-900/50 text-green-300' : 'bg-yellow-900/50 text-yellow-300'}`}>Score {clienteSelecionado.scoreCredito}</span>
                  {clienteSelecionado.recorrente && <span className="px-2 py-1 bg-blue-900/50 text-blue-300 rounded text-xs">🔄 Recorrente</span>}
                </div>
              </div>

              {/* Sugestões */}
              <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
                <h3 className="text-sm font-semibold text-slate-100 mb-4 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-400" />
                  Veículos Recomendados para {clienteSelecionado.nome.split(' ')[0]}
                  <span className="ml-2 text-xs text-slate-400">({sugestoesCliente.length} matches)</span>
                </h3>

                {sugestoesCliente.length > 0 ? (
                  <div className="space-y-4">
                    {sugestoesCliente.map((sug, i) => (
                      <div key={i} className={`bg-slate-700/30 rounded-xl p-4 border-l-4 ${sug.score >= 80 ? 'border-green-500' : sug.score >= 60 ? 'border-blue-500' : 'border-yellow-500'}`}>
                        {/* Header do veículo */}
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${i === 0 ? 'bg-yellow-500 text-yellow-900' : i === 1 ? 'bg-slate-300 text-slate-700' : 'bg-slate-600 text-slate-300'}`}>
                              #{i + 1}
                            </div>
                            <div>
                              <p className="text-slate-100 font-bold">{sug.veiculo.marca} {sug.veiculo.modelo} {sug.veiculo.ano}</p>
                              <p className="text-xs text-slate-400">{sug.veiculo.cor} • {sug.veiculo.km.toLocaleString()} km • {sug.veiculo.diasPatio} dias no pátio</p>
                            </div>
                          </div>
                          <div className="w-28"><ScoreBar score={sug.score} /></div>
                        </div>

                        {/* Alertas */}
                        {sug.alertas.length > 0 && (
                          <div className="mb-3 p-2 bg-yellow-900/20 border border-yellow-700 rounded-lg">
                            {sug.alertas.map((a, j) => (
                              <p key={j} className="text-xs text-yellow-300 flex items-center"><AlertCircle className="w-3 h-3 mr-1" />{a}</p>
                            ))}
                          </div>
                        )}

                        {/* Preços */}
                        <div className="grid grid-cols-2 gap-3 mb-3">
                          <div className="bg-green-900/20 border border-green-700 rounded-lg p-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center"><Banknote className="w-4 h-4 text-green-400 mr-2" /><span className="text-green-300 text-sm">À Vista</span></div>
                              <span className="text-xs text-green-400 bg-green-900/50 px-1.5 py-0.5 rounded">-{sug.precos.descontoVista}%</span>
                            </div>
                            <p className="text-xl font-bold text-green-400 mt-1">R$ {sug.precos.vista.toLocaleString()}</p>
                            <p className="text-xs text-slate-400">Economia de R$ {sug.precos.economia.toLocaleString()}</p>
                          </div>
                          <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-3">
                            <div className="flex items-center"><CreditCard className="w-4 h-4 text-blue-400 mr-2" /><span className="text-blue-300 text-sm">Financiado</span></div>
                            <p className="text-xl font-bold text-blue-400 mt-1">R$ {sug.precos.financiado.toLocaleString()}</p>
                            <p className="text-xs text-slate-400">Taxa: {dadosIniciais.macro.taxaFinanciamento.media}% a.m.</p>
                          </div>
                        </div>

                        {/* Simulação de Financiamento */}
                        {clienteSelecionado.formaPagamento === 'financiado' && (
                          <div className="bg-slate-800/50 rounded-lg p-3">
                            <p className="text-xs text-slate-400 mb-2">📊 Simulação de Financiamento:</p>
                            <div className="grid grid-cols-3 gap-2">
                              {sug.financiamento.opcoes.map((op, j) => (
                                <div key={j} className={`p-2 rounded border ${op.viavel48 ? 'bg-green-900/20 border-green-700' : 'bg-slate-700/50 border-slate-600'}`}>
                                  <p className="text-xs text-slate-300 font-medium">Entrada {op.percentual}%</p>
                                  <p className="text-xs text-slate-400">R$ {op.valorEntrada.toLocaleString()}</p>
                                  <p className={`text-sm font-bold ${op.viavel48 ? 'text-green-400' : 'text-slate-300'}`}>48x R$ {op.parcela48.toLocaleString()}</p>
                                  <p className={`text-xs ${parseFloat(op.comprometimento48) <= 30 ? 'text-green-400' : 'text-red-400'}`}>{op.comprometimento48}% renda</p>
                                </div>
                              ))}
                            </div>
                            {sug.financiamento.melhorOpcao && (
                              <div className="mt-2 p-2 bg-green-900/30 border border-green-600 rounded flex items-center">
                                <Check className="w-4 h-4 text-green-400 mr-2" />
                                <span className="text-xs text-green-300">Melhor opção: {sug.financiamento.melhorOpcao.percentual}% entrada = 48x R$ {sug.financiamento.melhorOpcao.parcela48.toLocaleString()} ({sug.financiamento.melhorOpcao.comprometimento48}% da renda)</span>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Fatores */}
                        <div className="mt-3 flex flex-wrap gap-1">
                          {sug.fatores.map((f, j) => (
                            <span key={j} className={`px-2 py-0.5 rounded text-xs ${f.tipo === 'positivo' ? 'bg-green-900/50 text-green-300' : f.tipo === 'oportunidade' ? 'bg-yellow-900/50 text-yellow-300' : 'bg-slate-600 text-slate-300'}`}>
                              {f.f}: +{f.v}
                            </span>
                          ))}
                        </div>

                        {/* Ações */}
                        <div className="mt-3 flex gap-2">
                          <button className="flex-1 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium flex items-center justify-center">
                            <Phone className="w-4 h-4 mr-2" />Contatar Cliente
                          </button>
                          <button className="flex-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium flex items-center justify-center">
                            <Mail className="w-4 h-4 mr-2" />Enviar Proposta
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Car className="w-12 h-12 mx-auto text-slate-600 mb-2" />
                    <p className="text-slate-400">Nenhum veículo compatível no momento</p>
                    <p className="text-xs text-slate-500 mt-1">Tente ajustar as preferências do cliente ou aguarde novos veículos</p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-8 text-center">
              <Users className="w-16 h-16 mx-auto text-slate-600 mb-4" />
              <h3 className="text-lg font-medium text-slate-300 mb-2">Selecione um Cliente</h3>
              <p className="text-slate-500 mb-4">Escolha um cliente na lista ao lado para ver sugestões de veículos personalizadas</p>
              <button onClick={abrirModalNovoCliente} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium inline-flex items-center">
                <Plus className="w-4 h-4 mr-2" />Cadastrar Novo Cliente
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Estoque
  const Estoque = () => (
    <div className="space-y-4">
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-3 flex flex-wrap items-center gap-3">
        <button onClick={abrirModalNovoVeiculo} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium flex items-center"><Plus className="w-4 h-4 mr-2" />Novo Veículo</button>
        <span className="text-slate-400 text-sm">{totalEstoque} veículos • R$ {(valorTotal/1000000).toFixed(1)}M</span>
      </div>
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-700/50"><tr>
            <th className="px-3 py-2 text-left text-xs text-slate-300">Veículo</th>
            <th className="px-3 py-2 text-left text-xs text-slate-300">Dias</th>
            <th className="px-3 py-2 text-left text-xs text-slate-300">Preço</th>
            <th className="px-3 py-2 text-left text-xs text-slate-300">Ações</th>
          </tr></thead>
          <tbody className="divide-y divide-slate-700">
            {inventario.map(v => (
              <tr key={v.id} className="hover:bg-slate-700/30">
                <td className="px-3 py-2"><p className="text-slate-100 font-medium">{v.marca} {v.modelo}</p><p className="text-xs text-slate-400">{v.ano} • {v.categoria}</p></td>
                <td className="px-3 py-2"><span className={`font-medium ${v.diasPatio > 90 ? 'text-red-400' : v.diasPatio > 60 ? 'text-yellow-400' : 'text-slate-200'}`}>{v.diasPatio}</span></td>
                <td className="px-3 py-2 text-green-400">R$ {v.precoAtual.toLocaleString()}</td>
                <td className="px-3 py-2">
                  <div className="flex gap-1">
                    <button onClick={() => abrirModalEditarVeiculo(v)} className="p-1.5 bg-blue-900/30 hover:bg-blue-900/50 border border-blue-700 rounded text-blue-300"><Edit3 className="w-3 h-3" /></button>
                    <button onClick={() => { setConfirmDelete(v.id); setDeleteType('veiculo'); }} className="p-1.5 bg-red-900/30 hover:bg-red-900/50 border border-red-700 rounded text-red-300"><Trash2 className="w-3 h-3" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Chat
  const Chat = () => {
    const enviar = () => {
      if (!input.trim()) return;
      setChat(p => [...p, { id: p.length + 1, tipo: 'user', txt: input }]);
      setInput(''); setTyping(true);
      setTimeout(() => {
        let r = 'Posso ajudar com clientes, veículos e sugestões!';
        const i = input.toLowerCase();
        if (i.includes('client')) r = `👥 Você tem ${totalClientes} clientes. Cadastre um novo para ver sugestões automáticas de veículos!`;
        else if (i.includes('veículo') || i.includes('estoque')) r = `🚗 ${totalEstoque} veículos em estoque (R$ ${(valorTotal/1000000).toFixed(1)}M).`;
        setChat(p => [...p, { id: p.length + 1, tipo: 'bot', txt: r }]);
        setTyping(false);
      }, 800);
    };
    return (
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-4">
        <h3 className="text-lg font-bold text-slate-100 mb-4">🚗 Mob.IA Chat</h3>
        <div className="bg-slate-700 rounded-lg h-64 flex flex-col">
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {chat.map(m => (
              <div key={m.id} className={`flex ${m.tipo === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${m.tipo === 'user' ? 'bg-orange-600 text-white' : 'bg-slate-600 text-slate-100'}`}>{m.txt}</div>
              </div>
            ))}
            {typing && <div className="flex justify-start"><div className="bg-slate-600 rounded-lg px-3 py-2">...</div></div>}
            <div ref={chatRef} />
          </div>
          <div className="p-3 border-t border-slate-600 flex space-x-2">
            <input value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && enviar()} className="flex-1 px-3 py-2 bg-slate-600 border border-slate-500 rounded text-slate-100 text-sm" placeholder="Pergunte..." />
            <button onClick={enviar} className="px-3 py-2 bg-orange-600 text-white rounded"><Send className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {showModalVeiculo && <ModalVeiculo />}
      {showModalCliente && <ModalCliente />}
      {confirmDelete && <ConfirmDeleteModal />}
      
      <div className="bg-slate-800/80 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg"><span className="text-white font-bold text-xs">M.IA</span></div>
              <div><h1 className="text-xl font-bold"><span className="text-orange-400">Mob</span><span className="text-orange-400 animate-pulse">.</span><span className="text-red-400">IA</span></h1><p className="text-xs text-slate-400">Vitex AI • Mobility Intelligence</p></div>
            </div>
            <div className="flex items-center space-x-1 px-2 py-1 bg-green-900/30 border border-green-700 rounded"><div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div><span className="text-xs text-green-400">Online</span></div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex flex-wrap gap-2 mb-4">
          <TabBtn id="dashboard" label="Dashboard" icon="📊" />
          <TabBtn id="clientes" label="Clientes" icon="👥" badge={totalClientes} />
          <TabBtn id="estoque" label="Estoque" icon="🚗" badge={inventario.filter(v => v.diasPatio > 90).length} />
          <TabBtn id="chat" label="Chat" icon="🤖" />
        </div>

        {tab === 'dashboard' && <Dashboard />}
        {tab === 'clientes' && <Clientes />}
        {tab === 'estoque' && <Estoque />}
        {tab === 'chat' && <Chat />}
      </div>

      <div className="bg-slate-800/50 border-t border-slate-700 mt-8"><div className="max-w-6xl mx-auto px-4 py-3 flex justify-between text-xs text-slate-400"><span>© 2025 Vitex AI | Mob.IA™</span><span className="text-green-400">● Online</span></div></div>
    </div>
  );
}
