
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ChartWidget } from '../components/ui/ChartWidget';
import { Table } from '../components/ui/Table';
import { Calculator, Download } from 'lucide-react';

const Tax = () => {
    const upcomingDeadlines = [
        { period: 'Q3 2023 Estimated Tax', dueDate: 'Oct 15, 2023', type: 'Federal', amount: '$12,500.00', status: 'Paid' },
        { period: 'Sep 2023 Sales Tax', dueDate: 'Oct 20, 2023', type: 'State (CA)', amount: '$3,420.50', status: 'Due Soon' },
        { period: 'Q4 2023 Estimated Tax', dueDate: 'Jan 15, 2024', type: 'Federal', amount: '$14,000.00', status: 'Upcoming' },
    ];

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between mb-2">
                <div>
                    <h1 className="text-2xl font-semibold">Tax & Compliance</h1>
                    <p className="text-secondary mt-1 text-sm">Track sales tax and view upcoming compliance deadlines.</p>
                </div>
                <Button variant="secondary" className="gap-2">
                    <Download size={16} /> Tax Reports
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-1" title="Estimated Tax Liability">
                    <div className="flex flex-col items-center justify-center p-6 text-center">
                        <div className="w-16 h-16 bg-[rgba(79,70,229,0.1)] text-[var(--accent-primary)] rounded-full flex items-center justify-center mb-4 border border-[rgba(79,70,229,0.2)]">
                            <Calculator size={32} />
                        </div>
                        <h2 className="text-4xl font-bold mb-2">$17,420.50</h2>
                        <p className="text-secondary text-sm">Total estimated liability for Current Quarter</p>
                        <Button className="mt-6 w-full gap-2">Pay Now</Button>
                    </div>
                </Card>

                <Card className="lg:col-span-2">
                    <ChartWidget
                        title="Tax Liability Over Time"
                        type="bar"
                        height={260}
                        dataSummary="YTD 2023"
                    />
                </Card>
            </div>

            <Card title="Upcoming Deadlines" noPadding>
                <Table
                    data={upcomingDeadlines}
                    keyExtractor={(row) => row.period}
                    columns={[
                        { header: 'Period', accessor: 'period', className: 'font-medium' },
                        { header: 'Type', accessor: 'type', className: 'text-sm text-secondary' },
                        { header: 'Due Date', accessor: 'dueDate', className: 'text-sm font-medium' },
                        { header: 'Est. Amount', accessor: 'amount', className: 'font-semibold' },
                        {
                            header: 'Status',
                            accessor: (row) => (
                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${row.status === 'Paid' ? 'bg-[rgba(16,185,129,0.1)] text-[var(--success)]' :
                                    row.status === 'Due Soon' ? 'bg-[var(--danger-bg)] text-[var(--danger)]' :
                                        'bg-[rgba(255,255,255,0.1)] text-secondary'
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

export default Tax;
