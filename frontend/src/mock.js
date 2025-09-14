// Mock data for KMRL application

export const mockUsers = {
  'user@demo.com': {
    email: 'user@demo.com',
    password: '123456',
    role: 'user',
    name: 'Priya Sharma',
    projects: ['Line 2 Extension', 'Station Upgrades'],
    phone: '+91 9876543210'
  },
  'staff@demo.com': {
    email: 'staff@demo.com',
    password: '123456',
    role: 'staff',
    name: 'Arjun Nair',
    projects: ['Line 2 Extension', 'Station Upgrades', 'AI Implementation'],
    phone: '+91 9876543211',
    department: 'Operations'
  }
};

export const metroStats = [
  { label: 'Daily Passengers', value: 85000, suffix: '+' },
  { label: 'Stations Operational', value: 27, suffix: '' },
  { label: 'Train Services', value: 180, suffix: '/day' },
  { label: 'Customer Satisfaction', value: 94, suffix: '%' }
];

export const metroUpdates = [
  {
    id: 1,
    title: 'Next Train Arrival',
    description: 'Aluva bound train arriving in 2 minutes at Kochi Airport',
    type: 'arrival',
    time: '2 mins',
    status: 'on-time'
  },
  {
    id: 2,
    title: 'Service Update',
    description: 'Line 2 scheduled maintenance from 11 PM to 5 AM',
    type: 'maintenance',
    time: '11 PM - 5 AM',
    status: 'scheduled'
  },
  {
    id: 3,
    title: 'New Feature',
    description: 'AI-powered document processing now live for staff',
    type: 'feature',
    time: 'Recently',
    status: 'active'
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    role: 'Station Manager',
    content: 'AI-powered document processing reduced our paperwork by 60% and improved efficiency significantly.',
    rating: 5
  },
  {
    id: 2,
    name: 'Meera Thomas',
    role: 'Operations Head',
    content: 'The automated scheduling system has streamlined our daily operations and reduced human errors.',
    rating: 5
  },
  {
    id: 3,
    name: 'Suresh Pillai',
    role: 'Technical Officer',
    content: 'Real-time monitoring and reporting features help us maintain better service quality.',
    rating: 5
  }
];

export const features = [
  {
    id: 1,
    title: 'AI Document Processing',
    description: 'Automatically process and categorize documents with intelligent extraction',
    icon: 'FileText',
    isLocked: false,
    requiredRole: null
  },
  {
    id: 2,
    title: 'Smart Scheduler',
    description: 'AI-powered task scheduling and resource allocation system',
    icon: 'Calendar',
    isLocked: true,
    requiredRole: 'user'
  },
  {
    id: 3,
    title: 'Advanced Reports',
    description: 'Comprehensive analytics and performance monitoring dashboards',
    icon: 'BarChart3',
    isLocked: true,
    requiredRole: 'staff'
  },
  {
    id: 4,
    title: 'Document Management',
    description: 'Centralized document storage with version control and collaboration',
    icon: 'FolderOpen',
    isLocked: true,
    requiredRole: 'staff'
  },
  {
    id: 5,
    title: 'Real-time Monitoring',
    description: 'Live tracking of metro operations and system performance',
    icon: 'Activity',
    isLocked: false,
    requiredRole: null
  },
  {
    id: 6,
    title: 'Staff Dashboard',
    description: 'Comprehensive overview of tasks, metrics, and system status',
    icon: 'LayoutDashboard',
    isLocked: true,
    requiredRole: 'staff'
  }
];

export const mockTasks = [
  {
    id: 1,
    title: 'Station Inspection Report',
    description: 'Complete monthly inspection of Kochi Airport station',
    dueDate: '2024-01-15',
    assignedTo: 'Priya Sharma',
    status: 'pending',
    priority: 'high'
  },
  {
    id: 2,
    title: 'Train Schedule Optimization',
    description: 'Review and optimize peak hour train schedules',
    dueDate: '2024-01-20',
    assignedTo: 'Arjun Nair',
    status: 'in-progress',
    priority: 'medium'
  }
];

export const mockDocuments = [
  {
    id: 1,
    title: 'Safety Protocol Manual v2.1',
    type: 'Manual',
    project: 'Safety Updates',
    lastModified: '2024-01-10',
    size: '2.4 MB',
    summary: 'Updated safety protocols for station operations including emergency procedures and passenger safety guidelines.'
  },
  {
    id: 2,
    title: 'Q4 Performance Report',
    type: 'Report',
    project: 'Performance Analysis',
    lastModified: '2024-01-08',
    size: '1.8 MB',
    summary: 'Quarterly performance analysis covering passenger satisfaction, operational efficiency, and financial metrics.'
  }
];

export const dashboardMetrics = [
  { title: 'Documents Processed', value: 1247, change: '+12%' },
  { title: 'Tasks Created', value: 89, change: '+5%' },
  { title: 'Pending Approvals', value: 23, change: '-8%' },
  { title: 'System Uptime', value: '99.9%', change: '+0.1%' }
];

export const recentActivity = [
  {
    id: 1,
    action: 'Document uploaded',
    user: 'Priya Sharma',
    item: 'Station Maintenance Report',
    time: '2 hours ago'
  },
  {
    id: 2,
    action: 'Task completed',
    user: 'Arjun Nair',
    item: 'Weekly Schedule Review',
    time: '4 hours ago'
  },
  {
    id: 3,
    action: 'Report generated',
    user: 'System',
    item: 'Monthly Performance Summary',
    time: '6 hours ago'
  }
];