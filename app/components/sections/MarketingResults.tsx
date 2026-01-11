'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Dot,
} from 'recharts';
import Button from '../ui/Button';
import { FiArrowUp, FiBarChart2 } from 'react-icons/fi';

export default function MarketingResults() {
  const [currentMetric, setCurrentMetric] = useState(0);
  
  // Marketing metrics data with proper chart data
  const metrics = [
    {
      label: 'LIVE CONVERSION RATE',
      value: '98.4%',
      gain: '+30%',
      color: '#10b981', // green-500
      lightColor: '#d1fae5', // green-100
      chartData: [
        { time: '00:00', value: 65 },
        { time: '06:00', value: 72 },
        { time: '12:00', value: 78 },
        { time: '18:00', value: 85 },
        { time: '24:00', value: 92 },
        { time: 'Now', value: 98.4 },
      ],
    },
    {
      label: 'ROI IMPROVEMENT',
      value: '245%',
      gain: '+45%',
      color: '#3b82f6', // blue-500
      lightColor: '#dbeafe', // blue-100
      chartData: [
        { time: '00:00', value: 120 },
        { time: '06:00', value: 150 },
        { time: '12:00', value: 180 },
        { time: '18:00', value: 210 },
        { time: '24:00', value: 230 },
        { time: 'Now', value: 245 },
      ],
    },
    {
      label: 'LEAD GENERATION',
      value: '1.2K',
      gain: '+68%',
      color: '#8b5cf6', // purple-500
      lightColor: '#ede9fe', // purple-100
      chartData: [
        { time: '00:00', value: 400 },
        { time: '06:00', value: 600 },
        { time: '12:00', value: 750 },
        { time: '18:00', value: 900 },
        { time: '24:00', value: 1050 },
        { time: 'Now', value: 1200 },
      ],
    },
    {
      label: 'ENGAGEMENT RATE',
      value: '87.3%',
      gain: '+52%',
      color: '#f59e0b', // orange-500
      lightColor: '#fed7aa', // orange-100
      chartData: [
        { time: '00:00', value: 45 },
        { time: '06:00', value: 55 },
        { time: '12:00', value: 65 },
        { time: '18:00', value: 72 },
        { time: '24:00', value: 80 },
        { time: 'Now', value: 87.3 },
      ],
    },
  ];

  // Rotate metrics every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMetric((prev) => (prev + 1) % metrics.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const currentData = metrics[currentMetric];

  // Custom dot component for the last point
  const CustomActiveDot = (props: any) => {
    const { cx, cy } = props;
    return (
      <motion.circle
        cx={cx}
        cy={cy}
        r={6}
        fill={currentData.color}
        initial={{ scale: 0 }}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
      />
    );
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.05) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Future-Proof Your{' '}
                <span className="block mt-2">
                  Business with{' '}
                  <span className="text-blue-600">Intelligent Marketing</span>
                </span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg md:text-xl text-gray-600 leading-relaxed"
            >
              We move beyond the buzzwords. Rimaltics integrates AI-powered marketing to automate campaigns, 
              predict customer behavior, and optimize conversion rates in real-time.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <Button 
                variant="primary" 
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Audit Your Marketing
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                View Case Studies
              </Button>
            </motion.div>

            {/* Key Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="grid grid-cols-3 gap-6 pt-8"
            >
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-1">500+</div>
                <div className="text-sm text-gray-600">Clients Served</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-1">98%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 mb-1">245%</div>
                <div className="text-sm text-gray-600">Avg ROI</div>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Live Metrics Card */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <motion.div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: currentData.color }}
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    {currentData.label}
                  </span>
                </div>
                <FiBarChart2 className="text-xl" style={{ color: currentData.color }} />
              </div>

              {/* Main Metric */}
              <div className="mb-6">
                <motion.div
                  key={currentMetric}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-5xl md:text-6xl font-bold mb-2"
                  style={{ color: currentData.color }}
                >
                  {currentData.value}
                </motion.div>
                <div className="flex items-center gap-2">
                  <FiArrowUp className="text-green-500" />
                  <span className="text-green-600 font-semibold">{currentData.gain} Gain</span>
                  <span className="text-gray-500 text-sm">vs last month</span>
                </div>
              </div>

              {/* Recharts Graph */}
              <div className="relative h-48 -mx-2 w-full">
                <ResponsiveContainer width="100%" height={192} minHeight={192}>
                  <AreaChart
                    data={currentData.chartData}
                    margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id={`gradient-${currentMetric}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={currentData.color} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={currentData.color} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                      dataKey="time"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#6b7280', fontSize: 12 }}
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#6b7280', fontSize: 12 }}
                      style={{ fontSize: '12px' }}
                      domain={['dataMin - 10', 'dataMax + 10']}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: `1px solid ${currentData.color}`,
                        borderRadius: '8px',
                        padding: '8px 12px',
                      }}
                      labelStyle={{ color: '#374151', fontWeight: 'bold' }}
                      formatter={(value: any) => [value, 'Value']}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke={currentData.color}
                      strokeWidth={3}
                      fill={`url(#gradient-${currentMetric})`}
                      dot={false}
                      activeDot={<CustomActiveDot />}
                      animationDuration={1500}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Metric Indicator Dots */}
              <div className="flex justify-center gap-2 mt-6">
                {metrics.map((metric, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentMetric(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentMetric
                        ? 'w-6'
                        : 'w-2 bg-gray-300'
                    }`}
                    style={{
                      backgroundColor: index === currentMetric ? metric.color : undefined,
                    }}
                    aria-label={`View ${metric.label}`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
