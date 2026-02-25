import React from 'react';
import './components.css';

interface ChartWidgetProps {
    title: string;
    type: 'bar' | 'line' | 'doughnut';
    height?: number;
    dataSummary?: string;
}

export const ChartWidget: React.FC<ChartWidgetProps> = ({
    title,
    type,
    height = 200,
    dataSummary
}) => {
    // Mocking the chart display with CSS for the purpose of the prototype

    const renderMockChart = () => {
        switch (type) {
            case 'bar':
                return (
                    <div className="flex items-end justify-between h-full pt-4 gap-2">
                        {[40, 70, 45, 90, 65, 85, 100].map((h, i) => (
                            <div key={i} className="mock-bar-container">
                                <div
                                    className="mock-bar"
                                    style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }}
                                ></div>
                                <span className="mock-label">{(i + 1) * 5}</span>
                            </div>
                        ))}
                    </div>
                );
            case 'line':
                return (
                    <div className="relative w-full h-full flex items-center justify-center">
                        <svg viewBox="0 0 100 50" className="w-full h-full preserve-3d" preserveAspectRatio="none">
                            <polyline
                                fill="none"
                                stroke="var(--accent-primary)"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="mock-line"
                                points="0,40 15,35 30,45 45,20 60,30 75,10 100,5"
                            />
                            <polyline
                                fill="url(#glow-gradient)"
                                opacity="0.3"
                                points="0,50 0,40 15,35 30,45 45,20 60,30 75,10 100,5 100,50"
                            />
                            <defs>
                                <linearGradient id="glow-gradient" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="1" />
                                    <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                );
            case 'doughnut':
                return (
                    <div className="flex items-center justify-center h-full relative">
                        <div className="mock-doughnut"></div>
                        <div className="absolute inset-0 flex items-center justify-center flex-col">
                            <span className="text-sm text-secondary">Total</span>
                            <span className="font-semibold text-lg">{dataSummary}</span>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="ui-chart-widget">
            <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-sm">{title}</h4>
                {dataSummary && type !== 'doughnut' && (
                    <span className="text-secondary text-sm font-semibold">{dataSummary}</span>
                )}
            </div>
            <div className="ui-chart-area" style={{ height: `${height}px` }}>
                {renderMockChart()}
            </div>
        </div>
    );
};
