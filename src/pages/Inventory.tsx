
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Table } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { Package, Plus, BarChart3, Settings } from 'lucide-react';

const Inventory = () => {
    const stockLevels = [
        { sku: 'PRD-001', name: 'Premium Widget', category: 'Hardware', stock: 124, status: 'In Stock', location: 'Warehouse A' },
        { sku: 'PRD-002', name: 'Standard Widget', category: 'Hardware', stock: 12, status: 'Low Stock', location: 'Warehouse A' },
        { sku: 'SRV-101', name: 'Consulting Hours', category: 'Service', stock: '∞', status: 'Available', location: 'Digital' },
        { sku: 'PRD-004', name: 'Deluxe Gadget', category: 'Hardware', stock: 0, status: 'Out of Stock', location: 'Warehouse B' },
    ];

    const projectExpenses = [
        { name: 'Website Redesign', budget: '$15,000', spent: '$12,450', percent: 83 },
        { name: 'Marketing Q4', budget: '$25,000', spent: '$8,200', percent: 32 },
        { name: 'Office Expansion', budget: '$50,000', spent: '$48,500', percent: 97 },
    ];

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between mb-2">
                <div>
                    <h1 className="text-2xl font-semibold">Inventory & Expenses</h1>
                    <p className="text-secondary mt-1 text-sm">Monitor stock levels and track multi-project expenses.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="secondary" className="gap-2">
                        <Settings size={16} /> Manage Categories
                    </Button>
                    <Button className="gap-2">
                        <Plus size={16} /> Add Item
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projectExpenses.map((project, i) => (
                    <Card key={i} className="p-4" title={project.name} action={<BarChart3 size={16} className="text-secondary" />}>
                        <div className="mt-2 flex justify-between items-end mb-2">
                            <div>
                                <span className="text-2xl font-semibold">{project.spent}</span>
                                <span className="text-sm text-secondary ml-1">/ {project.budget}</span>
                            </div>
                            <span className={`text-sm font-medium ${project.percent > 90 ? 'text-[var(--danger)]' :
                                project.percent > 75 ? 'text-[var(--warning)]' : 'text-[var(--success)]'
                                }`}>
                                {project.percent}%
                            </span>
                        </div>
                        {/* Progress Bar */}
                        <div className="w-full bg-[rgba(255,255,255,0.1)] rounded-full h-1.5 mt-2">
                            <div
                                className={`h-1.5 rounded-full ${project.percent > 90 ? 'bg-[var(--danger)]' :
                                    project.percent > 75 ? 'bg-[var(--warning)]' : 'bg-[var(--success)]'
                                    }`}
                                style={{ width: `${project.percent}%`, transition: 'width 1s ease-in-out' }}
                            ></div>
                        </div>
                    </Card>
                ))}
            </div>

            <Card title="Current Stock Levels" noPadding>
                <Table
                    data={stockLevels}
                    keyExtractor={(row) => row.sku}
                    columns={[
                        { header: 'SKU', accessor: 'sku', className: 'text-sm text-secondary' },
                        {
                            header: 'Product Name',
                            accessor: (row) => (
                                <div className="flex items-center gap-2 font-medium">
                                    <Package size={16} className="text-[var(--accent-primary)]" />
                                    {row.name}
                                </div>
                            )
                        },
                        { header: 'Category', accessor: 'category', className: 'text-sm text-secondary' },
                        { header: 'Stock', accessor: 'stock', className: 'font-semibold' },
                        { header: 'Location', accessor: 'location', className: 'text-sm' },
                        {
                            header: 'Status',
                            accessor: (row) => (
                                <Badge variant={
                                    row.status === 'In Stock' || row.status === 'Available' ? 'success' :
                                        row.status === 'Low Stock' ? 'warning' : 'danger'
                                }>
                                    {row.status}
                                </Badge>
                            )
                        },
                        {
                            header: 'Actions',
                            accessor: () => (
                                <Button variant="ghost" size="sm">Edit</Button>
                            )
                        }
                    ]}
                />
            </Card>
        </div>
    );
};

export default Inventory;
