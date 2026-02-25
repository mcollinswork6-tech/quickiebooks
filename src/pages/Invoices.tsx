
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Table } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { Plus, Send, MoreVertical, FileText } from 'lucide-react';

const Invoices = () => {
    const metrics = [
        { label: 'Outstanding Balance', value: '$34,500.00' },
        { label: 'Overdue', value: '$8,450.00' },
        { label: 'Paid Last 30 Days', value: '$52,100.00' },
    ];

    const invoices = [
        { id: 'INV-1042', client: 'Acme Corp', date: 'Oct 20, 2023', due: 'Nov 04, 2023', amount: '$4,500.00', status: 'Sent' },
        { id: 'INV-1043', client: 'Globex Inc', date: 'Oct 18, 2023', due: 'Oct 25, 2023', amount: '$1,250.00', status: 'Overdue' },
        { id: 'INV-1044', client: 'Stark Industries', date: 'Oct 15, 2023', due: 'Oct 30, 2023', amount: '$12,400.00', status: 'Paid' },
        { id: 'INV-1045', client: 'Wayne Enterprises', date: 'Oct 10, 2023', due: 'Oct 25, 2023', amount: '$8,500.00', status: 'Draft' },
    ];

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between mb-2">
                <div>
                    <h1 className="text-2xl font-semibold">Invoices</h1>
                    <p className="text-secondary mt-1 text-sm">Create custom invoices and handle collections.</p>
                </div>
                <Button className="gap-2">
                    <Plus size={16} /> Create Invoice
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {metrics.map((metric, i) => (
                    <Card key={i} className="p-4 relative overflow-hidden">
                        <h4 className="text-sm text-secondary font-medium">{metric.label}</h4>
                        <div className="mt-2 text-2xl font-semibold">{metric.value}</div>
                        {i === 1 && <div className="absolute top-0 right-0 w-2 h-full bg-[var(--danger)]"></div>}
                        {i === 2 && <div className="absolute top-0 right-0 w-2 h-full bg-[var(--success)]"></div>}
                    </Card>
                ))}
            </div>

            <Card title="Recent Invoices" action={<Button variant="ghost" size="sm">View All</Button>} noPadding>
                <Table
                    data={invoices}
                    keyExtractor={(row) => row.id}
                    columns={[
                        {
                            header: 'Invoice ID',
                            accessor: (row) => (
                                <div className="flex items-center gap-2 font-medium">
                                    <FileText size={16} className="text-secondary" />
                                    {row.id}
                                </div>
                            )
                        },
                        { header: 'Client', accessor: 'client', className: 'font-medium' },
                        { header: 'Issue Date', accessor: 'date', className: 'text-sm text-secondary' },
                        { header: 'Due Date', accessor: 'due', className: 'text-sm text-secondary' },
                        { header: 'Amount', accessor: 'amount', className: 'font-semibold' },
                        {
                            header: 'Status',
                            accessor: (row) => {
                                const variants: Record<string, "success" | "warning" | "danger" | "info" | "default"> = {
                                    'Paid': 'success',
                                    'Sent': 'info',
                                    'Overdue': 'danger',
                                    'Draft': 'default'
                                };
                                return <Badge variant={variants[row.status]}>{row.status}</Badge>;
                            }
                        },
                        {
                            header: 'Actions',
                            accessor: (row) => (
                                <div className="flex items-center gap-2">
                                    {row.status === 'Sent' && (
                                        <Button variant="ghost" size="sm" className="gap-1 p-1" title="Send Reminder">
                                            <Send size={14} />
                                        </Button>
                                    )}
                                    <Button variant="ghost" size="sm" className="p-1">
                                        <MoreVertical size={16} />
                                    </Button>
                                </div>
                            )
                        }
                    ]}
                />
            </Card>
        </div>
    );
};

export default Invoices;
