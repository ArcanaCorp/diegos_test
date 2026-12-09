import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function DashboardSkeleton() {
    return (
        <main className="admin-dashboard">
            <header className="admin-dashboard__header">
                <div style={{ width: '100%' }}>
                    <Skeleton width={150} height={12} />
                    <div style={{ marginTop: 10 }}>
                        <Skeleton width={230} height={30} />
                    </div>
                    <div style={{ marginTop: 8 }}>
                        <Skeleton width={280} height={14} />
                    </div>
                </div>
            </header>

            <section className="dashboard-metrics">
                {Array.from({ length: 4 }).map((_, index) => (
                    <article className="dashboard-metric" key={index}>
                        <div className="dashboard-metric__top">
                            <Skeleton width={105} height={13} />
                            <Skeleton circle width={38} height={38} />
                        </div>

                        <div style={{ marginTop: 17 }}>
                            <Skeleton width={125} height={29} />
                        </div>

                        <div style={{ marginTop: 9 }}>
                            <Skeleton width={115} height={12} />
                        </div>
                    </article>
                ))}
            </section>

            <div className="dashboard-content">
                <div className="dashboard-content__main">
                    <section className="dashboard-panel">
                        <div className="dashboard-panel__header">
                            <div style={{ flex: 1 }}>
                                <Skeleton width={145} height={15} />
                                <div style={{ marginTop: 7 }}>
                                    <Skeleton width={220} height={12} />
                                </div>
                            </div>
                            <Skeleton circle width={35} height={35} />
                        </div>

                        <div style={{ padding: 22 }}>
                            <Skeleton height={220} />
                        </div>
                    </section>

                    <section className="dashboard-panel">
                        <div className="dashboard-panel__header">
                            <div style={{ flex: 1 }}>
                                <Skeleton width={190} height={15} />
                                <div style={{ marginTop: 7 }}>
                                    <Skeleton width={210} height={12} />
                                </div>
                            </div>
                            <Skeleton circle width={35} height={35} />
                        </div>

                        <div style={{ padding: 22 }}>
                            <Skeleton height={90} />
                        </div>
                    </section>
                </div>

                <aside className="dashboard-content__side">
                    <section className="dashboard-panel">
                        <div className="dashboard-panel__header">
                            <div style={{ flex: 1 }}>
                                <Skeleton width={145} height={15} />
                                <div style={{ marginTop: 7 }}>
                                    <Skeleton width={120} height={12} />
                                </div>
                            </div>
                            <Skeleton circle width={35} height={35} />
                        </div>

                        <div style={{ padding: '10px 20px' }}>
                            {Array.from({ length: 5 }).map((_, index) => (
                                <div
                                    key={index}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 12,
                                        padding: '15px 0',
                                    }}
                                >
                                    <Skeleton circle width={36} height={36} />
                                    <div style={{ flex: 1 }}>
                                        <Skeleton width="70%" height={12} />
                                        <div style={{ marginTop: 6 }}>
                                            <Skeleton width="45%" height={10} />
                                        </div>
                                    </div>
                                    <Skeleton width={55} height={13} />
                                </div>
                            ))}
                        </div>
                    </section>
                </aside>
            </div>
        </main>
    );
}