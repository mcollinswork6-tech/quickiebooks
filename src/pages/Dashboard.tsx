
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ChartWidget } from '../components/ui/ChartWidget';
import { Table } from '../components/ui/Table';
import { ArrowUpRight, ArrowDownRight, Download } from 'lucide-react';

const Dashboard = () => {

    const metrics = [
        { label: 'Total Balance', value: '$84,235.00', trend: '+4.5%', isUp: true },
        { label: 'Revenue (MTD)', value: '$24,500.00', trend: '+12.5%', isUp: true },
        { label: 'Expenses (MTD)', value: '$8,240.00', trend: '-2.4%', isUp: false },
        { label: 'Pending Invoices', value: '$12,450.00', trend: '5 invoices', isUp: true, neutral: true }
    ];

    const recentTransactions = [
        { id: '1', date: 'Oct 24, 2023', description: 'Stripe Payout', amount: '+$4,250.00', status: 'Completed', type: 'income' },
        { id: '2', date: 'Oct 23, 2023', description: 'AWS Services', amount: '-$124.50', status: 'Completed', type: 'expense' },
        { id: '3', date: 'Oct 22, 2023', description: 'Upwork Global', amount: '-$850.00', status: 'Pending', type: 'expense' },
        { id: '4', date: 'Oct 21, 2023', description: 'Client Invoice #1042', amount: '+$1,500.00', status: 'Completed', type: 'income' },
    ];

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between mb-2">
                <div>
                    <h1 className="text-2xl font-semibold">Dashboard</h1>
                    <p className="text-secondary mt-1 text-sm">Welcome back, here's your financial overview.</p>
                </div>
                <Button variant="secondary" className="gap-2">
                    <Download size={16} /> Export Report
                </Button>
            </div>

            {/* KPI Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {metrics.map((metric, i) => (
                    <Card key={i} className="p-4 relative overflow-hidden">
                        <h4 className="text-sm text-secondary font-medium">{metric.label}</h4>
                        <div className="mt-2 text-2xl font-semibold">{metric.value}</div>
                        <div className={`mt-2 text-sm flex items-center gap-1 font-medium ${metric.neutral ? 'text-secondary' : (metric.isUp ? 'text-[var(--success)]' : 'text-[var(--danger)]')
                            }`}>
                            {!metric.neutral && (metric.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />)}
                            {metric.trend}
                        </div>
                        {/* Subtle glow decorative effect */}
                        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[var(--accent-glow)] rounded-full blur-2xl opacity-50"></div>
                    </Card>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <ChartWidget
                        title="Cash Flow Overview"
                        type="line"
                        height={240}
                        dataSummary="Oct 1 - Oct 31"
                    />
                </Card>
                <Card>
                    <ChartWidget
                        title="Revenue Categories"
                        type="doughnut"
                        height={240}
                        dataSummary="$24.5k"
                    />
                </Card>
            </div>

            {/* Recent Activity Table */}
            <Card title="Recent Transactions" noPadding>
                <Table
                    data={recentTransactions}
                    keyExtractor={(row) => row.id}
                    columns={[
                        { header: 'Date', accessor: 'date', className: 'text-sm text-secondary' },
                        { header: 'Description', accessor: 'description', className: 'font-medium' },
                        {
                            header: 'Amount',
                            accessor: (row) => (
                                <span className={row.type === 'income' ? 'text-[var(--success)]' : ''}>
                                    {row.amount}
                                </span>
                            )
                        },
                        {
                            header: 'Status',
                            accessor: (row) => (
                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${row.status === 'Completed' ? 'bg-[rgba(16,185,129,0.1)] text-[var(--success)]' : 'bg-[rgba(245,158,11,0.1)] text-[var(--warning)]'
                                    }`}>
                                    {row.status}
                                </span>
                            )
                        }
                    ]}
                />
            </Card>
        </div>
    );
};

export default Dashboard;
