import React, { useEffect, useState } from 'react';
import { getTasks } from '../api';
import { CheckCircle, Clock, List, AlertCircle } from 'lucide-react';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0, overdue: 0 });

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const { data } = await getTasks();
                setTasks(data);
                calculateStats(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchTasks();
    }, []);

    const calculateStats = (tasksList) => {
        const now = new Date();
        const total = tasksList.length;
        const completed = tasksList.filter(t => t.status === 'Completed').length;
        const pending = tasksList.filter(t => t.status !== 'Completed').length;
        const overdue = tasksList.filter(t => t.status !== 'Completed' && new Date(t.dueDate) < now).length;
        setStats({ total, completed, pending, overdue });
    };

    const cards = [
        { title: 'Total Tasks', value: stats.total, icon: List, color: 'text-blue-600', bg: 'bg-blue-100' },
        { title: 'Completed', value: stats.completed, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' },
        { title: 'Pending', value: stats.pending, icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100' },
        { title: 'Overdue', value: stats.overdue, icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-100' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
                <p className="text-gray-500 mt-2">Track your team's progress and task statistics.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card, index) => (
                    <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{card.title}</p>
                                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{card.value}</p>
                            </div>
                            <div className={`${card.bg} p-3 rounded-lg`}>
                                <card.icon className={`w-6 h-6 ${card.color}`} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">Recent Tasks</h2>
                </div>
                <div className="divide-y divide-gray-100 dark:divide-gray-700">
                    {tasks.slice(0, 5).map((task) => (
                        <div key={task._id} className="px-6 py-4 flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-900 dark:text-white">{task.title}</p>
                                <p className="text-sm text-gray-500">Project: {task.projectId?.title}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                task.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                task.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                            }`}>
                                {task.status}
                            </span>
                        </div>
                    ))}
                    {tasks.length === 0 && (
                        <div className="px-6 py-8 text-center text-gray-500">No tasks found.</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
