
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Table } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { ArrowLeftRight, Check, Plus, Upload } from 'lucide-react';

const Transactions = () => {
    const accountBalances = [
        { name: 'Main Business Checking', lastFour: '4092', balance: '$68,245.00', status: 'Connected' },
        { name: 'High Yield Savings', lastFour: '8103', balance: '$120,500.00', status: 'Connected' },
        { name: 'Corporate Credit Card', lastFour: '3321', balance: '-$4,510.82', status: 'Needs Attention' },
    ];

    const transactions = [
        { id: '1', date: 'Oct 24, 2023', description: 'Stripe Payout', category: 'Sales', amount: '+$4,250.00', matched: true, type: 'income' },
        { id: '2', date: 'Oct 23, 2023', description: 'AWS Services', category: 'Software', amount: '-$124.50', matched: true, type: 'expense' },
        { id: '3', date: 'Oct 22, 2023', description: 'Upwork Global', category: 'Contractors', amount: '-$850.00', matched: false, type: 'expense' },
        { id: '4', date: 'Oct 21, 2023', description: 'Gusto Payroll', category: 'Payroll', amount: '-$12,450.00', matched: true, type: 'expense' },
        { id: '5', date: 'Oct 20, 2023', description: 'WeWork Office Space', category: 'Rent', amount: '-$3,500.00', matched: false, type: 'expense' },
    ];

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between mb-2">
                <div>
                    <h1 className="text-2xl font-semibold">Transactions & Bank Feeds</h1>
                    <p className="text-secondary mt-1 text-sm">Categorize expenses and match transactions automatically.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="secondary" className="gap-2">
                        <Upload size={16} /> Import
                    </Button>
                    <Button className="gap-2">
                        <Plus size={16} /> Add Transaction
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {accountBalances.map((account, i) => (
                    <Card key={i} className="p-4 relative">
                        <div className="flex items-center justify-between mb-4">
                            <div className="font-medium text-sm">{account.name}</div>
                            <div className="text-xs text-secondary">• {account.lastFour}</div>
                        </div>
                        <div className="text-2xl font-semibold mb-2">{account.balance}</div>
                        <Badge variant={account.status === 'Connected' ? 'success' : 'warning'}>
                            {account.status}
                        </Badge>
                    </Card>
                ))}
            </div>

            <Card title="Bank Feeds & Categorization" noPadding>
                <Table
                    data={transactions}
                    keyExtractor={(row) => row.id}
                    columns={[
                        { header: 'Date', accessor: 'date', className: 'text-sm text-secondary' },
                        { header: 'Description', accessor: 'description', className: 'font-medium' },
                        {
                            header: 'Category',
                            accessor: (row) => (
                                <Badge variant="default">{row.category}</Badge>
                            )
                        },
                        {
                            header: 'Match Status',
                            accessor: (row) => (
                                row.matched ?
                                    <span className="flex items-center gap-1 text-[var(--success)] text-sm font-medium">
                                        <Check size={14} /> Matched
                                    </span> :
                                    <span className="flex items-center gap-1 text-[var(--warning)] text-sm font-medium">
                                        <ArrowLeftRight size={14} /> Needs Review
                                    </span>
                            )
                        },
                        {
                            header: 'Amount',
                            accessor: (row) => (
                                <span className={row.type === 'income' ? 'text-[var(--success)]' : ''}>
                                    {row.amount}
                                </span>
                            )
                        },
                        {
                            header: 'Actions',
                            accessor: () => (
                                <Button variant="ghost" size="sm">Review</Button>
                            )
                        }
                    ]}
                />
            </Card>
        </div>
    );
};

export default Transactions;
