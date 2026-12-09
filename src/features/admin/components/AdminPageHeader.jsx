import { Plus } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function AdminPageHeader({ title, description, actionLabel, onAction, actionIcon: ActionIcon = Plus, children }) {
    return (
        <header className="admin-page-header">
            <div className="admin-page-header__content">
                <div>
                    <h1>{title}</h1>
                    <p>{description}</p>
                </div>

                {actionLabel && (
                    <Button onClick={onAction} iconLeft={<ActionIcon size={18} />}>{actionLabel}</Button>
                )}
            </div>

            {children}
        </header>
    );
}