import React, { ReactNode } from 'react';
import './components.css';

interface CardProps {
    children: ReactNode;
    className?: string;
    title?: string;
    action?: ReactNode;
    noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({
    children,
    className = '',
    title,
    action,
    noPadding = false
}) => {
    return (
        <div className={`ui-card ${className}`}>
            {(title || action) && (
                <div className="ui-card-header">
                    {title && <h3 className="ui-card-title">{title}</h3>}
                    {action && <div>{action}</div>}
                </div>
            )}
            <div className={`ui-card-body ${noPadding ? 'no-padding' : ''}`}>
                {children}
            </div>
        </div>
    );
};
