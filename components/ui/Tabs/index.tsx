export interface TabItem {
    id: string;
    label: string;
}

export interface TabsProps {
    tabs: any;
    activeTab: string;
    onTabChange: (tabId: string) => void;
    fullWidth?: boolean;
    className?: string;
}

const Tabs: React.FC<TabsProps> = ({
    tabs,
    activeTab,
    onTabChange,
    fullWidth = false,
    className = "",
}) => {
    return (
        <div
            className={`flex gap-2 border-b border-card-border sticky top-0 z-10 ${className}`}
        >
            {tabs.map((tab: any) => {
                const isActive = activeTab === tab.id;
                return (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => onTabChange(tab.id)}
                        className={`outline-none px-4 py-3 -mb-px whitespace-nowrap text-[15px] transition-all duration-200 border-b-2 ${fullWidth ? "flex-1" : ""
                            } ${isActive
                                ? "border-primary-600 text-primary-700 font-medium"
                                : "border-transparent text-foreground-light hover:text-foreground"
                            }`}
                    >
                        {tab.label}
                    </button>
                );
            })}
        </div>
    );
};

export default Tabs;