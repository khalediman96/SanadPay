import React from 'react';

interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: Date;
  color: string;
  icon: string;
  description?: string;
  monthlyTarget?: number;
}

interface SavingsGoalChartProps {
  goals: SavingsGoal[];
  currency?: string;
  showTimeRemaining?: boolean;
  chartType?: 'progress' | 'circular' | 'timeline';
  className?: string;
}

const SavingsGoalChart: React.FC<SavingsGoalChartProps> = ({
  goals,
  currency = '$',
  showTimeRemaining = true,
  chartType = 'progress',
  className = ''
}) => {
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency === '$' ? 'USD' : 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const calculateProgress = (current: number, target: number): number => {
    return target > 0 ? Math.min((current / target) * 100, 100) : 0;
  };

  const calculateTimeRemaining = (targetDate: Date): string => {
    const now = new Date();
    const timeDiff = targetDate.getTime() - now.getTime();
    const daysRemaining = Math.ceil(timeDiff / (1000 * 3600 * 24));
    
    if (daysRemaining < 0) return 'Overdue';
    if (daysRemaining === 0) return 'Due today';
    if (daysRemaining === 1) return '1 day left';
    if (daysRemaining < 30) return `${daysRemaining} days left`;
    
    const monthsRemaining = Math.floor(daysRemaining / 30);
    if (monthsRemaining === 1) return '1 month left';
    if (monthsRemaining < 12) return `${monthsRemaining} months left`;
    
    const yearsRemaining = Math.floor(monthsRemaining / 12);
    return `${yearsRemaining} year${yearsRemaining !== 1 ? 's' : ''} left`;
  };

  const calculateMonthlyNeeded = (goal: SavingsGoal): number => {
    const remaining = goal.targetAmount - goal.currentAmount;
    const now = new Date();
    const monthsRemaining = Math.max(1, 
      (goal.targetDate.getFullYear() - now.getFullYear()) * 12 + 
      (goal.targetDate.getMonth() - now.getMonth())
    );
    return remaining / monthsRemaining;
  };

  const getProgressStatus = (progress: number): { status: string; color: string; icon: string } => {
    if (progress >= 100) return { status: 'Completed', color: '#10b981', icon: '🎉' };
    if (progress >= 75) return { status: 'Almost there', color: '#059669', icon: '🚀' };
    if (progress >= 50) return { status: 'Halfway', color: '#0891b2', icon: '💪' };
    if (progress >= 25) return { status: 'Good start', color: '#0284c7', icon: '📈' };
    return { status: 'Just started', color: '#6366f1', icon: '🌱' };
  };

  const generateCircularProgress = (goal: SavingsGoal, size: number = 120) => {
    const progress = calculateProgress(goal.currentAmount, goal.targetAmount);
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
      <div className="circular-progress-container">
        <svg width={size} height={size} className="circular-progress">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="8"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={goal.color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
            className="progress-circle"
          />
        </svg>
        <div className="circular-progress-content">
          <div className="progress-percentage">{Math.round(progress)}%</div>
          <div className="progress-icon">{goal.icon}</div>
        </div>
      </div>
    );
  };

  const renderProgressChart = () => (
    <div className="progress-chart">
      {goals.map((goal) => {
        const progress = calculateProgress(goal.currentAmount, goal.targetAmount);
        const progressStatus = getProgressStatus(progress);
        const monthlyNeeded = calculateMonthlyNeeded(goal);
        const timeRemaining = calculateTimeRemaining(goal.targetDate);
        
        return (
          <div key={goal.id} className="goal-item">
            <div className="goal-header">
              <div className="goal-info">
                <div className="goal-icon-title">
                  <span className="goal-icon">{goal.icon}</span>
                  <div className="goal-text">
                    <h4 className="goal-name">{goal.name}</h4>
                    {goal.description && (
                      <p className="goal-description">{goal.description}</p>
                    )}
                  </div>
                </div>
                
                <div className="goal-status">
                  <span className="status-icon">{progressStatus.icon}</span>
                  <span 
                    className="status-text"
                    style={{ color: progressStatus.color }}
                  >
                    {progressStatus.status}
                  </span>
                </div>
              </div>
              
              <div className="goal-amounts">
                <div className="current-amount">
                  {formatCurrency(goal.currentAmount)}
                </div>
                <div className="target-amount">
                  of {formatCurrency(goal.targetAmount)}
                </div>
              </div>
            </div>

            <div className="goal-progress">
              <div className="progress-bar-container">
                <div 
                  className="progress-bar-fill"
                  style={{ 
                    width: `${progress}%`,
                    backgroundColor: goal.color
                  }}
                />
              </div>
              
              <div className="progress-details">
                <span className="progress-percentage">{Math.round(progress)}%</span>
                {showTimeRemaining && (
                  <span className="time-remaining">{timeRemaining}</span>
                )}
              </div>
            </div>

            <div className="goal-metrics">
              <div className="metric-item">
                <span className="metric-label">Remaining</span>
                <span className="metric-value">
                  {formatCurrency(Math.max(0, goal.targetAmount - goal.currentAmount))}
                </span>
              </div>
              
              <div className="metric-item">
                <span className="metric-label">Monthly needed</span>
                <span className="metric-value">
                  {formatCurrency(Math.max(0, monthlyNeeded))}
                </span>
              </div>
              
              {goal.monthlyTarget && (
                <div className="metric-item">
                  <span className="metric-label">Monthly target</span>
                  <span className="metric-value">
                    {formatCurrency(goal.monthlyTarget)}
                  </span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderCircularChart = () => (
    <div className="circular-chart">
      <div className="circular-goals-grid">
        {goals.map((goal) => {
          const timeRemaining = calculateTimeRemaining(goal.targetDate);
          
          return (
            <div key={goal.id} className="circular-goal-item">
              {generateCircularProgress(goal)}
              
              <div className="goal-details">
                <h4 className="goal-name">{goal.name}</h4>
                <div className="goal-amounts">
                  <span className="current">{formatCurrency(goal.currentAmount)}</span>
                  <span className="separator"> / </span>
                  <span className="target">{formatCurrency(goal.targetAmount)}</span>
                </div>
                {showTimeRemaining && (
                  <div className="time-remaining">{timeRemaining}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderTimelineChart = () => {
    const sortedGoals = [...goals].sort((a, b) => a.targetDate.getTime() - b.targetDate.getTime());
    
    return (
      <div className="timeline-chart">
        {sortedGoals.map((goal, index) => {
          const progress = calculateProgress(goal.currentAmount, goal.targetAmount);
          const timeRemaining = calculateTimeRemaining(goal.targetDate);
          
          return (
            <div key={goal.id} className="timeline-item">
              <div className="timeline-marker">
                <div 
                  className="marker-dot"
                  style={{ backgroundColor: goal.color }}
                />
                {index < sortedGoals.length - 1 && (
                  <div className="timeline-line" />
                )}
              </div>
              
              <div className="timeline-content">
                <div className="timeline-header">
                  <div className="goal-info">
                    <span className="goal-icon">{goal.icon}</span>
                    <h4 className="goal-name">{goal.name}</h4>
                  </div>
                  <div className="goal-date">
                    {goal.targetDate.toLocaleDateString()}
                  </div>
                </div>
                
                <div className="timeline-progress">
                  <div className="progress-bar-container">
                    <div 
                      className="progress-bar-fill"
                      style={{ 
                        width: `${progress}%`,
                        backgroundColor: goal.color
                      }}
                    />
                  </div>
                  <div className="progress-info">
                    <span>{Math.round(progress)}%</span>
                    <span>{timeRemaining}</span>
                  </div>
                </div>
                
                <div className="timeline-amounts">
                  <span className="current-amount">
                    {formatCurrency(goal.currentAmount)}
                  </span>
                  <span className="target-amount">
                    of {formatCurrency(goal.targetAmount)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const getTotalProgress = (): number => {
    if (goals.length === 0) return 0;
    const totalCurrent = goals.reduce((sum, goal) => sum + goal.currentAmount, 0);
    const totalTarget = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);
    return calculateProgress(totalCurrent, totalTarget);
  };

  const getCompletedGoals = (): number => {
    return goals.filter(goal => goal.currentAmount >= goal.targetAmount).length;
  };

  return (
    <div className={`savings-goal-chart ${chartType} ${className}`}>
      <div className="chart-header">
        <div className="chart-title-section">
          <h3 className="chart-title">Savings Goals</h3>
          <div className="chart-summary">
            <span className="goals-count">{goals.length} goals</span>
            <span className="completed-count">
              {getCompletedGoals()} completed
            </span>
          </div>
        </div>
        
        <div className="overall-progress">
          <div className="overall-percentage">{Math.round(getTotalProgress())}%</div>
          <div className="overall-label">Overall Progress</div>
        </div>
      </div>

      <div className="chart-content">
        {chartType === 'progress' && renderProgressChart()}
        {chartType === 'circular' && renderCircularChart()}
        {chartType === 'timeline' && renderTimelineChart()}
      </div>

      {goals.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🎯</div>
          <h4 className="empty-title">No Savings Goals Yet</h4>
          <p className="empty-description">
            Start setting savings goals to track your progress and stay motivated.
          </p>
          <button className="add-goal-button">Add Your First Goal</button>
        </div>
      )}
    </div>
  );
};

export default SavingsGoalChart;
