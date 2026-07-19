export type AssetStatus =
  | 'Em uso'
  | 'Disponível'
  | 'Emprestado'
  | 'Em manutenção'
  | 'Desativado'
  | 'Perdido'
  | 'Descartado';

export type Asset = {
  id: string;
  tag: string;
  name: string;
  category: 'Notebook' | 'Desktop' | 'Servidor' | 'Rede' | 'Periférico' | 'Software' | 'Impressora' | 'Monitor';
  subcategory?: string;
  brand: string;
  model: string;
  manufacturer: string;
  serial: string;
  internalCode: string;
  barcode: string;
  status: AssetStatus;
  assignee: string;
  branch: string;
  department: string;
  room: string;
  location: string;
  purchaseDate: string;
  purchaseValue: number;
  currentValue: number;
  warrantyEnd: string;
  usefulLifeYears: number;
  critical: boolean;
  tags: string[];
  notes?: string;
};

export const branches = ['São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Curitiba', 'Recife'];
export const departments = ['TI', 'Financeiro', 'RH', 'Operações', 'Vendas', 'Marketing'];
export const rooms = ['Sala 101', 'Sala 102', 'Sala 201', 'Datacenter', 'Almoxarifado', 'Sala Técnica', 'Andar 5 · Mesa 12'];
export const categories = ['Notebook', 'Desktop', 'Servidor', 'Rede', 'Periférico', 'Software', 'Impressora', 'Monitor'];
export const subcategories: Record<string, string[]> = {
  Notebook: ['Ultraportátil', 'Corporativo', 'Workstation'],
  Servidor: ['Rack', 'Tower', 'Blade'],
  Rede: ['Switch', 'Roteador', 'Access Point'],
  Periférico: ['Teclado', 'Mouse', 'Headset'],
};

export const assets: Asset[] = [
  { id: '1', tag: 'NB-00231', name: 'Notebook Dell Latitude 5440', category: 'Notebook', subcategory: 'Corporativo', brand: 'Dell', model: 'Latitude 5440', manufacturer: 'Dell', serial: 'DL5440-7821', internalCode: 'INT-001', barcode: '7891234560011', status: 'Em uso', assignee: 'Mariana Costa', branch: 'São Paulo', department: 'TI', room: 'Andar 5 · Mesa 12', location: 'Andar 5 · Mesa 12', purchaseDate: '2024-01-15', purchaseValue: 8500, currentValue: 6800, warrantyEnd: '2027-01-15', usefulLifeYears: 4, critical: false, tags: ['prioridade', 'TI'] },
  { id: '2', tag: 'SRV-0042', name: 'Servidor HPE ProLiant DL380', category: 'Servidor', subcategory: 'Rack', brand: 'HPE', model: 'ProLiant DL380 Gen10', manufacturer: 'HPE', serial: 'HPE380-2294', internalCode: 'INT-002', barcode: '7891234560028', status: 'Em uso', assignee: 'Datacenter', branch: 'São Paulo', department: 'TI', room: 'Datacenter', location: 'Datacenter · Rack A2', purchaseDate: '2023-06-10', purchaseValue: 65000, currentValue: 45000, warrantyEnd: '2026-06-10', usefulLifeYears: 5, critical: true, tags: ['crítico', 'produção'] },
  { id: '3', tag: 'SW-0118', name: 'Switch Cisco Catalyst 2960', category: 'Rede', subcategory: 'Switch', brand: 'Cisco', model: 'Catalyst 2960-24TT', manufacturer: 'Cisco', serial: 'C2960-4471', internalCode: 'INT-003', barcode: '7891234560035', status: 'Em uso', assignee: 'Infraestrutura', branch: 'Rio de Janeiro', department: 'TI', room: 'Sala Técnica', location: 'Sala técnica', purchaseDate: '2023-03-22', purchaseValue: 4200, currentValue: 3100, warrantyEnd: '2026-03-22', usefulLifeYears: 6, critical: true, tags: ['rede'] },
  { id: '4', tag: 'LIC-0331', name: 'Licença Microsoft 365 E3', category: 'Software', brand: 'Microsoft', model: 'M365 E3', manufacturer: 'Microsoft', serial: 'MS-9921-E3', internalCode: 'INT-004', barcode: '7891234560042', status: 'Em uso', assignee: 'Rafael Andrade', branch: 'São Paulo', department: 'Financeiro', room: '—', location: '—', purchaseDate: '2024-02-01', purchaseValue: 1200, currentValue: 900, warrantyEnd: '2025-02-01', usefulLifeYears: 1, critical: false, tags: ['licença'] },
  { id: '5', tag: 'MON-0099', name: 'Monitor LG UltraFine 27"', category: 'Monitor', brand: 'LG', model: '27UP850', manufacturer: 'LG', serial: 'LG27-3320', internalCode: 'INT-005', barcode: '7891234560059', status: 'Em uso', assignee: 'Beatriz Lima', branch: 'Belo Horizonte', department: 'RH', room: 'Sala 201', location: 'Andar 3 · Mesa 4', purchaseDate: '2023-11-05', purchaseValue: 2800, currentValue: 2100, warrantyEnd: '2025-11-05', usefulLifeYears: 5, critical: false, tags: [] },
  { id: '6', tag: 'NB-00245', name: 'Notebook Lenovo ThinkPad X1', category: 'Notebook', subcategory: 'Ultraportátil', brand: 'Lenovo', model: 'ThinkPad X1 Carbon', manufacturer: 'Lenovo', serial: 'TPX1-6612', internalCode: 'INT-006', barcode: '7891234560066', status: 'Em manutenção', assignee: '—', branch: 'Curitiba', department: 'Vendas', room: 'Sala 102', location: 'Assistência TechFix', purchaseDate: '2024-03-18', purchaseValue: 12000, currentValue: 9600, warrantyEnd: '2027-03-18', usefulLifeYears: 4, critical: false, tags: ['manutenção'] },
  { id: '7', tag: 'IMP-0007', name: 'Impressora HP LaserJet Pro', category: 'Impressora', brand: 'HP', model: 'LaserJet Pro M404', manufacturer: 'HP', serial: 'HP404-8841', internalCode: 'INT-007', barcode: '7891234560073', status: 'Disponível', assignee: '—', branch: 'São Paulo', department: 'TI', room: 'Almoxarifado', location: 'Almoxarifado', purchaseDate: '2023-08-30', purchaseValue: 1900, currentValue: 1400, warrantyEnd: '2025-08-30', usefulLifeYears: 5, critical: false, tags: [] },
  { id: '8', tag: 'DKT-0012', name: 'Desktop Dell OptiPlex 7090', category: 'Desktop', brand: 'Dell', model: 'OptiPlex 7090 SFF', manufacturer: 'Dell', serial: 'DL7090-5523', internalCode: 'INT-008', barcode: '7891234560080', status: 'Em uso', assignee: 'Diego Martins', branch: 'Recife', department: 'Operações', room: 'Sala 101', location: 'Andar 2 · Mesa 8', purchaseDate: '2023-05-12', purchaseValue: 5200, currentValue: 3900, warrantyEnd: '2026-05-12', usefulLifeYears: 5, critical: false, tags: [] },
  { id: '9', tag: 'LIC-0340', name: 'Licença Adobe Creative Cloud', category: 'Software', brand: 'Adobe', model: 'CC Teams', manufacturer: 'Adobe', serial: 'AD-4471-CC', internalCode: 'INT-009', barcode: '7891234560097', status: 'Em uso', assignee: 'Camila Rocha', branch: 'São Paulo', department: 'Marketing', room: '—', location: '—', purchaseDate: '2024-01-10', purchaseValue: 2400, currentValue: 1800, warrantyEnd: '2025-01-10', usefulLifeYears: 1, critical: false, tags: ['licença'] },
  { id: '10', tag: 'RTR-0021', name: 'Roteador Mikrotik RB4011', category: 'Rede', subcategory: 'Roteador', brand: 'Mikrotik', model: 'RB4011iGS+', manufacturer: 'Mikrotik', serial: 'MK4011-1192', internalCode: 'INT-010', barcode: '7891234560103', status: 'Em uso', assignee: 'Infraestrutura', branch: 'Rio de Janeiro', department: 'TI', room: 'Sala Técnica', location: 'Sala técnica', purchaseDate: '2023-07-14', purchaseValue: 3100, currentValue: 2300, warrantyEnd: '2026-07-14', usefulLifeYears: 6, critical: true, tags: ['rede', 'crítico'] },
  { id: '11', tag: 'KB-0301', name: 'Teclado Logitech MX Keys', category: 'Periférico', subcategory: 'Teclado', brand: 'Logitech', model: 'MX Keys', manufacturer: 'Logitech', serial: 'LG-MX-7782', internalCode: 'INT-011', barcode: '7891234560110', status: 'Disponível', assignee: '—', branch: 'São Paulo', department: 'TI', room: 'Almoxarifado', location: 'Almoxarifado', purchaseDate: '2024-02-20', purchaseValue: 650, currentValue: 520, warrantyEnd: '2026-02-20', usefulLifeYears: 4, critical: false, tags: [] },
  { id: '12', tag: 'SRV-0043', name: 'Servidor Dell PowerEdge R650', category: 'Servidor', subcategory: 'Rack', brand: 'Dell', model: 'PowerEdge R650', manufacturer: 'Dell', serial: 'DL650-3398', internalCode: 'INT-012', barcode: '7891234560127', status: 'Desativado', assignee: '—', branch: 'São Paulo', department: 'TI', room: 'Depósito', location: 'Depósito', purchaseDate: '2020-09-01', purchaseValue: 48000, currentValue: 8000, warrantyEnd: '2023-09-01', usefulLifeYears: 5, critical: false, tags: ['legado'] },
  { id: '13', tag: 'NB-00250', name: 'Notebook Apple MacBook Pro 14"', category: 'Notebook', subcategory: 'Workstation', brand: 'Apple', model: 'MacBook Pro 14 M3', manufacturer: 'Apple', serial: 'AP-MBP-5510', internalCode: 'INT-013', barcode: '7891234560134', status: 'Emprestado', assignee: 'Thiago Nunes', branch: 'Rio de Janeiro', department: 'TI', room: 'Sala 201', location: 'Empréstimo · Filial SP', purchaseDate: '2024-04-01', purchaseValue: 18000, currentValue: 17000, warrantyEnd: '2027-04-01', usefulLifeYears: 4, critical: false, tags: ['prioridade'] },
  { id: '14', tag: 'MON-0102', name: 'Monitor Samsung Odyssey G7', category: 'Monitor', brand: 'Samsung', model: 'Odyssey G7 32"', manufacturer: 'Samsung', serial: 'SM-G7-2204', internalCode: 'INT-014', barcode: '7891234560141', status: 'Perdido', assignee: '—', branch: 'Curitiba', department: 'Vendas', room: 'Sala 102', location: 'Desconhecida', purchaseDate: '2023-02-10', purchaseValue: 4200, currentValue: 2600, warrantyEnd: '2025-02-10', usefulLifeYears: 5, critical: false, tags: ['perda'] },
  { id: '15', tag: 'IMP-0009', name: 'Impressora Epson EcoTank', category: 'Impressora', brand: 'Epson', model: 'EcoTank L6290', manufacturer: 'Epson', serial: 'EP-L6290-9921', internalCode: 'INT-015', barcode: '7891234560158', status: 'Descartado', assignee: '—', branch: 'Recife', department: 'Operações', room: 'Depósito', location: 'Descarte ecológico', purchaseDate: '2019-05-20', purchaseValue: 1600, currentValue: 0, warrantyEnd: '2022-05-20', usefulLifeYears: 4, critical: false, tags: ['descarte'] },
];

export type Movement = {
  id: string;
  assetTag: string;
  assetName: string;
  type: 'Check-in' | 'Check-out' | 'Empréstimo' | 'Transferência' | 'Manutenção' | 'Reserva';
  from: string;
  to: string;
  user: string;
  date: string;
  status: 'Concluída' | 'Pendente' | 'Aprovada';
};

export const movements: Movement[] = [
  { id: 'm1', assetTag: 'NB-00231', assetName: 'Notebook Dell Latitude 5440', type: 'Check-out', from: 'Almoxarifado', to: 'Mariana Costa', user: 'Carlos Silva', date: '2024-05-12 09:32', status: 'Concluída' },
  { id: 'm2', assetTag: 'SRV-0042', assetName: 'Servidor HPE ProLiant DL380', type: 'Manutenção', from: 'Datacenter', to: 'Assistência HPE', user: 'TI', date: '2024-05-11 14:10', status: 'Concluída' },
  { id: 'm3', assetTag: 'LIC-0331', assetName: 'Licença Microsoft 365 E3', type: 'Check-out', from: 'Licenças', to: 'Rafael Andrade', user: 'TI', date: '2024-05-10 11:05', status: 'Concluída' },
  { id: 'm4', assetTag: 'SW-0118', assetName: 'Switch Cisco Catalyst 2960', type: 'Check-in', from: 'Filial RJ', to: 'Almoxarifado SP', user: 'Ana Prado', date: '2024-05-09 16:48', status: 'Concluída' },
  { id: 'm5', assetTag: 'NB-00245', assetName: 'Notebook Lenovo ThinkPad X1', type: 'Manutenção', from: 'Beatriz Lima', to: 'Assistência TechFix', user: 'Beatriz Lima', date: '2024-05-08 10:20', status: 'Concluída' },
  { id: 'm6', assetTag: 'DKT-0012', assetName: 'Desktop Dell OptiPlex 7090', type: 'Transferência', from: 'Filial SP', to: 'Filial Recife', user: 'TI', date: '2024-05-07 08:15', status: 'Concluída' },
  { id: 'm7', assetTag: 'MON-0099', assetName: 'Monitor LG UltraFine 27"', type: 'Check-out', from: 'Almoxarifado', to: 'Beatriz Lima', user: 'Ana Prado', date: '2024-05-06 13:40', status: 'Concluída' },
  { id: 'm8', assetTag: 'NB-00250', assetName: 'Notebook Apple MacBook Pro 14"', type: 'Empréstimo', from: 'Filial RJ', to: 'Filial SP', user: 'Thiago Nunes', date: '2024-05-05 15:22', status: 'Aprovada' },
  { id: 'm9', assetTag: 'IMP-0007', assetName: 'Impressora HP LaserJet Pro', type: 'Reserva', from: 'Almoxarifado', to: 'Financeiro', user: 'Carlos Silva', date: '2024-05-04 09:00', status: 'Pendente' },
];

export type License = {
  id: string;
  name: string;
  vendor: string;
  seats: number;
  used: number;
  start: string;
  end: string;
  status: 'Ativa' | 'Expirando' | 'Expirada';
  key: string;
  monthlyCost: number;
};

export const licenses: License[] = [
  { id: 'l1', name: 'Microsoft 365 E3', vendor: 'Microsoft', seats: 120, used: 108, start: '2024-02-01', end: '2025-02-01', status: 'Ativa', key: 'XXXX-XXXX-XXXX-E3', monthlyCost: 36 },
  { id: 'l2', name: 'Adobe Creative Cloud', vendor: 'Adobe', seats: 18, used: 15, start: '2024-01-10', end: '2025-01-10', status: 'Ativa', key: 'YYYY-YYYY-YYYY-CC', monthlyCost: 200 },
  { id: 'l3', name: 'JetBrains All Products', vendor: 'JetBrains', seats: 25, used: 22, start: '2023-12-01', end: '2024-12-01', status: 'Expirando', key: 'ZZZZ-ZZZZ-ZZZZ-JB', monthlyCost: 77 },
  { id: 'l4', name: 'Slack Pro', vendor: 'Slack', seats: 200, used: 187, start: '2024-03-01', end: '2025-03-01', status: 'Ativa', key: 'SLCK-PRO-2024', monthlyCost: 10 },
  { id: 'l5', name: 'Jira Software', vendor: 'Atlassian', seats: 40, used: 38, start: '2023-09-15', end: '2024-09-15', status: 'Expirada', key: 'JIRA-SW-2023', monthlyCost: 50 },
  { id: 'l6', name: 'GitHub Enterprise', vendor: 'GitHub', seats: 30, used: 28, start: '2024-04-01', end: '2025-04-01', status: 'Ativa', key: 'GH-ENT-2024', monthlyCost: 84 },
];

export type Subscription = {
  id: string;
  name: string;
  vendor: string;
  cost: number;
  cycle: 'Mensal' | 'Anual';
  nextRenewal: string;
  status: 'Ativa' | 'Expirando' | 'Expirada';
};

export const subscriptions: Subscription[] = [
  { id: 's1', name: 'AWS EC2 (produção)', vendor: 'Amazon', cost: 4200, cycle: 'Mensal', nextRenewal: '2024-06-01', status: 'Ativa' },
  { id: 's2', name: 'Azure SQL Database', vendor: 'Microsoft', cost: 1800, cycle: 'Mensal', nextRenewal: '2024-06-05', status: 'Ativa' },
  { id: 's3', name: 'Cloudflare Business', vendor: 'Cloudflare', cost: 240, cycle: 'Mensal', nextRenewal: '2024-05-28', status: 'Expirando' },
  { id: 's4', name: 'Datadog Pro', vendor: 'Datadog', cost: 980, cycle: 'Anual', nextRenewal: '2024-12-01', status: 'Ativa' },
];

export type Maintenance = {
  id: string;
  assetTag: string;
  assetName: string;
  type: 'Preventiva' | 'Corretiva' | 'Atualização';
  provider: string;
  status: 'Agendada' | 'Em andamento' | 'Concluída';
  date: string;
  cost: number;
  contract?: string;
};

export const maintenances: Maintenance[] = [
  { id: 'mt1', assetTag: 'SRV-0042', assetName: 'Servidor HPE ProLiant DL380', type: 'Preventiva', provider: 'HPE Support', status: 'Em andamento', date: '2024-05-11', cost: 1200, contract: 'CT-0042' },
  { id: 'mt2', assetTag: 'NB-00245', assetName: 'Notebook Lenovo ThinkPad X1', type: 'Corretiva', provider: 'TechFix', status: 'Em andamento', date: '2024-05-08', cost: 480 },
  { id: 'mt3', assetTag: 'SW-0118', assetName: 'Switch Cisco Catalyst 2960', type: 'Atualização', provider: 'Equipe interna', status: 'Agendada', date: '2024-05-20', cost: 0 },
  { id: 'mt4', assetTag: 'IMP-0007', assetName: 'Impressora HP LaserJet Pro', type: 'Preventiva', provider: 'HP Care', status: 'Concluída', date: '2024-04-28', cost: 220, contract: 'CT-0007' },
  { id: 'mt5', assetTag: 'DKT-0012', assetName: 'Desktop Dell OptiPlex 7090', type: 'Corretiva', provider: 'TechFix', status: 'Concluída', date: '2024-04-15', cost: 350 },
];

export type Alert = {
  id: string;
  title: string;
  level: 'info' | 'warning' | 'critical';
  date: string;
  category: 'Garantia' | 'Licença' | 'Manutenção' | 'Estoque' | 'Inventário';
};

export const alerts: Alert[] = [
  { id: 'a1', title: 'Garantia do SRV-0042 vence em 7 dias', level: 'warning', date: '2024-05-12', category: 'Garantia' },
  { id: 'a2', title: 'Licença JetBrains expira em 30 dias', level: 'warning', date: '2024-05-12', category: 'Licença' },
  { id: 'a3', title: 'Manutenção agendada para SRV-0042', level: 'info', date: '2024-05-11', category: 'Manutenção' },
  { id: 'a4', title: 'Check-out pendente do NB-00245', level: 'critical', date: '2024-05-08', category: 'Inventário' },
  { id: 'a5', title: 'Licença Jira Software expirada', level: 'critical', date: '2024-05-01', category: 'Licença' },
  { id: 'a6', title: 'Estoque baixo de toner HP CF259A', level: 'warning', date: '2024-05-10', category: 'Estoque' },
];

export type Employee = {
  id: string;
  name: string;
  role: string;
  branch: string;
  department: string;
  assets: number;
  email: string;
  phone: string;
};

export const employees: Employee[] = [
  { id: 'e1', name: 'Mariana Costa', role: 'Head de TI', branch: 'São Paulo', department: 'TI', assets: 3, email: 'mariana@empresa.com', phone: '+55 11 90000-0001' },
  { id: 'e2', name: 'Rafael Andrade', role: 'Gerente de TI', branch: 'São Paulo', department: 'Financeiro', assets: 2, email: 'rafael@empresa.com', phone: '+55 11 90000-0002' },
  { id: 'e3', name: 'Beatriz Lima', role: 'Coordenadora de TI', branch: 'Belo Horizonte', department: 'RH', assets: 4, email: 'beatriz@empresa.com', phone: '+55 31 90000-0003' },
  { id: 'e4', name: 'Diego Martins', role: 'CIO', branch: 'Recife', department: 'Operações', assets: 2, email: 'diego@empresa.com', phone: '+55 81 90000-0004' },
  { id: 'e5', name: 'Camila Rocha', role: 'Diretora de TI', branch: 'São Paulo', department: 'Marketing', assets: 3, email: 'camila@empresa.com', phone: '+55 11 90000-0005' },
  { id: 'e6', name: 'Thiago Nunes', role: 'Gerente de Infra', branch: 'Rio de Janeiro', department: 'TI', assets: 5, email: 'thiago@empresa.com', phone: '+55 21 90000-0006' },
  { id: 'e7', name: 'Carlos Silva', role: 'Analista de Suporte', branch: 'São Paulo', department: 'TI', assets: 1, email: 'carlos@empresa.com', phone: '+55 11 90000-0007' },
  { id: 'e8', name: 'Ana Prado', role: 'Analista de TI', branch: 'Rio de Janeiro', department: 'TI', assets: 2, email: 'ana@empresa.com', phone: '+55 21 90000-0008' },
];

export type Supplier = {
  id: string;
  name: string;
  cnpj: string;
  contact: string;
  email: string;
  category: string;
  rating: number;
};

export const suppliers: Supplier[] = [
  { id: 'sp1', name: 'TechFix Assistência', cnpj: '12.345.678/0001-90', contact: 'João', email: 'joao@techfix.com', category: 'Manutenção', rating: 4.7 },
  { id: 'sp2', name: 'Dell Brasil', cnpj: '23.456.789/0001-01', contact: 'Suporte', email: 'vendas@dell.com', category: 'Hardware', rating: 4.9 },
  { id: 'sp3', name: 'HPE Partner', cnpj: '34.567.890/0001-12', contact: 'Marina', email: 'marina@hpe.com', category: 'Servidores', rating: 4.8 },
  { id: 'sp4', name: 'Cisco Reseller', cnpj: '45.678.901/0001-23', contact: 'Paulo', email: 'paulo@cisco.com', category: 'Rede', rating: 4.6 },
  { id: 'sp5', name: 'TecnoSuprimentos', cnpj: '56.789.012/0001-34', contact: 'Lia', email: 'lia@tecnosup.com', category: 'Consumíveis', rating: 4.4 },
];

export type Contract = {
  id: string;
  code: string;
  supplier: string;
  type: 'Manutenção' | 'Suporte' | 'Licença' | 'Hardware';
  start: string;
  end: string;
  value: number;
  status: 'Ativo' | 'Expirando' | 'Expirado';
};

export const contracts: Contract[] = [
  { id: 'c1', code: 'CT-0042', supplier: 'HPE Partner', type: 'Manutenção', start: '2023-06-10', end: '2026-06-10', value: 24000, status: 'Ativo' },
  { id: 'c2', code: 'CT-0007', supplier: 'HP Care', type: 'Suporte', start: '2023-08-30', end: '2025-08-30', value: 4800, status: 'Ativo' },
  { id: 'c3', code: 'CT-0118', supplier: 'Cisco Reseller', type: 'Suporte', start: '2023-03-22', end: '2026-03-22', value: 8400, status: 'Ativo' },
  { id: 'c4', code: 'CT-0331', supplier: 'Microsoft', type: 'Licença', start: '2024-02-01', end: '2025-02-01', value: 4320, status: 'Expirando' },
];

export type PurchaseRequest = {
  id: string;
  code: string;
  item: string;
  quantity: number;
  requester: string;
  department: string;
  estimatedValue: number;
  status: 'Pendente' | 'Aprovada' | 'Reprovada' | 'Comprado';
  date: string;
};

export const purchaseRequests: PurchaseRequest[] = [
  { id: 'p1', code: 'SC-0042', item: '10x Notebook Dell Latitude 5450', quantity: 10, requester: 'Mariana Costa', department: 'TI', estimatedValue: 85000, status: 'Pendente', date: '2024-05-12' },
  { id: 'p2', code: 'SC-0041', item: '5x Monitor LG 27"', quantity: 5, requester: 'Beatriz Lima', department: 'RH', estimatedValue: 14000, status: 'Aprovada', date: '2024-05-10' },
  { id: 'p3', code: 'SC-0040', item: '20x Licença Microsoft 365 E3', quantity: 20, requester: 'Rafael Andrade', department: 'Financeiro', estimatedValue: 24000, status: 'Comprado', date: '2024-05-05' },
  { id: 'p4', code: 'SC-0039', item: '2x Switch Cisco Catalyst 9300', quantity: 2, requester: 'Thiago Nunes', department: 'TI', estimatedValue: 18000, status: 'Pendente', date: '2024-05-08' },
  { id: 'p5', code: 'SC-0038', item: '50x Toner HP CF259A', quantity: 50, requester: 'Carlos Silva', department: 'TI', estimatedValue: 5000, status: 'Reprovada', date: '2024-05-02' },
];

export type StockItem = {
  id: string;
  name: string;
  type: 'Equipamento' | 'Peça' | 'Acessório' | 'Consumível';
  quantity: number;
  min: number;
  unit: string;
  location: string;
};

export const stockItems: StockItem[] = [
  { id: 'st1', name: 'Notebook Dell Latitude 5450', type: 'Equipamento', quantity: 8, min: 5, unit: 'un', location: 'Almoxarifado SP' },
  { id: 'st2', name: 'SSD 1TB Samsung 870', type: 'Peça', quantity: 24, min: 10, unit: 'un', location: 'Almoxarifado SP' },
  { id: 'st3', name: 'Teclado Logitech K380', type: 'Acessório', quantity: 6, min: 8, unit: 'un', location: 'Almoxarifado RJ' },
  { id: 'st4', name: 'Toner HP CF259A', type: 'Consumível', quantity: 3, min: 10, unit: 'un', location: 'Almoxarifado SP' },
  { id: 'st5', name: 'Memória RAM 16GB DDR4', type: 'Peça', quantity: 18, min: 6, unit: 'un', location: 'Almoxarifado BH' },
  { id: 'st6', name: 'Mouse Logitech MX Master 3', type: 'Acessório', quantity: 12, min: 5, unit: 'un', location: 'Almoxarifado SP' },
  { id: 'st7', name: 'Cabo de rede Cat6 3m', type: 'Consumível', quantity: 2, min: 20, unit: 'un', location: 'Almoxarifado RJ' },
];

export type TimelineEvent = {
  id: string;
  type: 'movimentacao' | 'manutencao' | 'alerta' | 'cadastro' | 'licenca' | 'auditoria';
  title: string;
  user: string;
  time: string;
};

export const timeline: TimelineEvent[] = [
  { id: 't1', type: 'movimentacao', title: 'Check-out do NB-00231 para Mariana Costa', user: 'Carlos Silva', time: 'há 5 min' },
  { id: 't2', type: 'alerta', title: 'Garantia do SRV-0042 vence em 7 dias', user: 'Sistema', time: 'há 12 min' },
  { id: 't3', type: 'manutencao', title: 'Manutenção preventiva iniciada no SRV-0042', user: 'TI', time: 'há 1 h' },
  { id: 't4', type: 'cadastro', title: 'Novo ativo NB-00250 cadastrado', user: 'Ana Prado', time: 'há 2 h' },
  { id: 't5', type: 'licenca', title: 'Licença Adobe CC renovada por 12 meses', user: 'Rafael Andrade', time: 'há 3 h' },
  { id: 't6', type: 'auditoria', title: 'Auditoria de inventário concluída · Filial RJ', user: 'Thiago Nunes', time: 'há 5 h' },
  { id: 't7', type: 'movimentacao', title: 'Transferência do DKT-0012 para Filial Recife', user: 'TI', time: 'há 8 h' },
  { id: 't8', type: 'alerta', title: 'Estoque baixo de toner HP CF259A', user: 'Sistema', time: 'há 1 d' },
];

export type InventorySession = {
  id: string;
  name: string;
  scope: 'Parcial' | 'Completo' | 'Por setor';
  branch: string;
  responsible: string;
  status: 'Em andamento' | 'Concluída' | 'Agendada';
  scanned: number;
  expected: number;
  date: string;
};

export const inventorySessions: InventorySession[] = [
  { id: 'iv1', name: 'Inventário Q2 · Filial SP', scope: 'Completo', branch: 'São Paulo', responsible: 'Mariana Costa', status: 'Em andamento', scanned: 482, expected: 620, date: '2024-05-12' },
  { id: 'iv2', name: 'Inventário Setor TI · RJ', scope: 'Por setor', branch: 'Rio de Janeiro', responsible: 'Thiago Nunes', status: 'Concluída', scanned: 184, expected: 184, date: '2024-05-05' },
  { id: 'iv3', name: 'Inventário Rápido · Almoxarifado', scope: 'Parcial', branch: 'São Paulo', responsible: 'Carlos Silva', status: 'Agendada', scanned: 0, expected: 96, date: '2024-05-22' },
];

export type InventoryDivergence = {
  id: string;
  assetTag: string;
  assetName: string;
  type: 'Não encontrado' | 'Duplicado' | 'Localização incorreta' | 'Responsável incorreto';
  severity: 'alta' | 'média' | 'baixa';
  detected: string;
};

export const divergences: InventoryDivergence[] = [
  { id: 'd1', assetTag: 'MON-0102', assetName: 'Monitor Samsung Odyssey G7', type: 'Não encontrado', severity: 'alta', detected: '2024-05-12' },
  { id: 'd2', assetTag: 'NB-00245', assetName: 'Notebook Lenovo ThinkPad X1', type: 'Localização incorreta', severity: 'média', detected: '2024-05-11' },
  { id: 'd3', assetTag: 'KB-0301', assetName: 'Teclado Logitech MX Keys', type: 'Duplicado', severity: 'baixa', detected: '2024-05-10' },
];

export type SystemUser = {
  id: string;
  name: string;
  email: string;
  role: 'Administrador' | 'Gestor' | 'Analista' | 'Somente leitura';
  team: string;
  twoFA: boolean;
  lastLogin: string;
  status: 'Ativo' | 'Inativo';
};

export const systemUsers: SystemUser[] = [
  { id: 'u1', name: 'Mariana Costa', email: 'mariana@empresa.com', role: 'Administrador', team: 'TI', twoFA: true, lastLogin: '2024-05-12 08:30', status: 'Ativo' },
  { id: 'u2', name: 'Rafael Andrade', email: 'rafael@empresa.com', role: 'Gestor', team: 'Financeiro', twoFA: true, lastLogin: '2024-05-12 09:15', status: 'Ativo' },
  { id: 'u3', name: 'Beatriz Lima', email: 'beatriz@empresa.com', role: 'Analista', team: 'RH', twoFA: false, lastLogin: '2024-05-11 17:40', status: 'Ativo' },
  { id: 'u4', name: 'Carlos Silva', email: 'carlos@empresa.com', role: 'Analista', team: 'TI', twoFA: true, lastLogin: '2024-05-12 08:00', status: 'Ativo' },
  { id: 'u5', name: 'Ana Prado', email: 'ana@empresa.com', role: 'Gestor', team: 'TI', twoFA: true, lastLogin: '2024-05-10 14:20', status: 'Inativo' },
];

export type SystemLog = {
  id: string;
  action: string;
  entity: string;
  user: string;
  ip: string;
  timestamp: string;
};

export const systemLogs: SystemLog[] = [
  { id: 'lg1', action: 'CREATE', entity: 'Asset#NB-00250', user: 'ana@empresa.com', ip: '200.150.10.5', timestamp: '2024-05-12 10:32:14' },
  { id: 'lg2', action: 'UPDATE', entity: 'Asset#SRV-0042', user: 'mariana@empresa.com', ip: '200.150.10.2', timestamp: '2024-05-12 09:48:01' },
  { id: 'lg3', action: 'DELETE', entity: 'Movement#m-legacy-99', user: 'carlos@empresa.com', ip: '200.150.10.8', timestamp: '2024-05-12 08:15:33' },
  { id: 'lg4', action: 'LOGIN', entity: 'User#mariana@empresa.com', user: 'mariana@empresa.com', ip: '200.150.10.2', timestamp: '2024-05-12 08:30:00' },
  { id: 'lg5', action: 'EXPORT', entity: 'Report#inventario-completo', user: 'rafael@empresa.com', ip: '200.150.10.3', timestamp: '2024-05-11 16:22:48' },
  { id: 'lg6', action: 'UPDATE', entity: 'License#LIC-0331', user: 'rafael@empresa.com', ip: '200.150.10.3', timestamp: '2024-05-11 11:05:09' },
];

export type Automation = {
  id: string;
  name: string;
  trigger: string;
  action: string;
  enabled: boolean;
  lastRun: string;
};

export const automations: Automation[] = [
  { id: 'au1', name: 'Alerta de garantia vencendo', trigger: 'Garantia < 30 dias', action: 'Enviar e-mail + criar alerta', enabled: true, lastRun: '2024-05-12 06:00' },
  { id: 'au2', name: 'Renovação de licença', trigger: 'Licença < 30 dias', action: 'Notificar gestor + abrir OS', enabled: true, lastRun: '2024-05-12 06:00' },
  { id: 'au3', name: 'Estoque mínimo', trigger: 'Estoque < mínimo', action: 'Criar solicitação de compra', enabled: true, lastRun: '2024-05-10 14:30' },
  { id: 'au4', name: 'Check-out pendente', trigger: 'Check-out > 7 dias sem retorno', action: 'Alertar responsável', enabled: false, lastRun: '2024-05-08 09:00' },
  { id: 'au5', name: 'Depreciação mensal', trigger: 'Todo dia 1º', action: 'Recalcular valor contábil', enabled: true, lastRun: '2024-05-01 00:00' },
];

export type AIInsight = {
  id: string;
  type: 'Duplicidade' | 'Substituição' | 'Manutenção' | 'Inconsistência' | 'Custo' | 'Relatório';
  title: string;
  description: string;
  confidence: number;
  severity: 'info' | 'warning' | 'critical';
};

export const aiInsights: AIInsight[] = [
  { id: 'ai1', type: 'Duplicidade', title: 'Possível ativo duplicado detectado', description: 'NB-00231 e NB-00232 possuem o mesmo número de série. Verifique o cadastro.', confidence: 92, severity: 'warning' },
  { id: 'ai2', type: 'Substituição', title: 'Substituição recomendada em 6 meses', description: 'SRV-0043 está em fim de vida útil. Previsão de substituição: nov/2024.', confidence: 87, severity: 'info' },
  { id: 'ai3', type: 'Manutenção', title: 'Manutenção preventiva sugerida', description: 'SW-0118 não recebe manutenção há 14 meses. Sugira agendamento.', confidence: 95, severity: 'warning' },
  { id: 'ai4', type: 'Inconsistência', title: 'Inconsistência de localização', description: 'NB-00245 consta em manutenção mas está marcado como Em uso.', confidence: 99, severity: 'critical' },
  { id: 'ai5', type: 'Custo', title: 'Oportunidade de economia', description: 'Licença Jira expirada ainda cobra 38 assentos. Cancele a renovação.', confidence: 91, severity: 'info' },
  { id: 'ai6', type: 'Relatório', title: 'Relatório mensal pronto', description: 'Gerei o relatório de inventário de maio automaticamente.', confidence: 100, severity: 'info' },
];

export type SupportTicket = {
  id: string;
  code: string;
  subject: string;
  requester: string;
  priority: 'Baixa' | 'Média' | 'Alta' | 'Crítica';
  status: 'Aberto' | 'Em andamento' | 'Resolvido' | 'Fechado';
  date: string;
};

export const supportTickets: SupportTicket[] = [
  { id: 'tk1', code: 'TK-0042', subject: 'Dúvida sobre importação em massa', requester: 'Carlos Silva', priority: 'Média', status: 'Aberto', date: '2024-05-12' },
  { id: 'tk2', code: 'TK-0041', subject: 'Integração com Microsoft 365', requester: 'Mariana Costa', priority: 'Alta', status: 'Em andamento', date: '2024-05-11' },
  { id: 'tk3', code: 'TK-0040', subject: 'Erro ao gerar etiqueta QR', requester: 'Ana Prado', priority: 'Baixa', status: 'Resolvido', date: '2024-05-10' },
  { id: 'tk4', code: 'TK-0039', subject: 'Solicitação de novo relatório', requester: 'Rafael Andrade', priority: 'Média', status: 'Fechado', date: '2024-05-08' },
];

export type KnowledgeArticle = {
  id: string;
  title: string;
  category: string;
  views: number;
  updated: string;
};

export const knowledgeBase: KnowledgeArticle[] = [
  { id: 'kb1', title: 'Como importar ativos via CSV', category: 'Ativos', views: 1240, updated: '2024-05-01' },
  { id: 'kb2', title: 'Configurar integração com Microsoft 365', category: 'Integrações', views: 880, updated: '2024-04-22' },
  { id: 'kb3', title: 'Gerar etiquetas QR Code em massa', category: 'Etiquetas', views: 642, updated: '2024-04-15' },
  { id: 'kb4', title: 'Criar automações de alerta', category: 'Automações', views: 530, updated: '2024-04-10' },
  { id: 'kb5', title: 'Configurar 2FA para usuários', category: 'Segurança', views: 410, updated: '2024-04-05' },
];

export type PortalRequest = {
  id: string;
  employee: string;
  type: 'Solicitar' | 'Devolver' | 'Consultar';
  item: string;
  status: 'Pendente' | 'Aprovado' | 'Recusado' | 'Concluído';
  date: string;
};

export const portalRequests: PortalRequest[] = [
  { id: 'pr1', employee: 'Diego Martins', type: 'Solicitar', item: 'Notebook Dell Latitude 5450', status: 'Pendente', date: '2024-05-12' },
  { id: 'pr2', employee: 'Camila Rocha', type: 'Devolver', item: 'Monitor LG UltraFine 27"', status: 'Aprovado', date: '2024-05-11' },
  { id: 'pr3', employee: 'Beatriz Lima', type: 'Consultar', item: 'Status do NB-00245', status: 'Concluído', date: '2024-05-10' },
  { id: 'pr4', employee: 'Thiago Nunes', type: 'Solicitar', item: 'Headset Jabra Evolve2 65', status: 'Recusado', date: '2024-05-08' },
];

export const inventoryScore = 87;
export const complianceScore = 94;
