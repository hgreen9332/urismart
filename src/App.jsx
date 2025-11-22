import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, 
  Droplets, 
  AlertTriangle, 
  User, 
  Home, 
  TrendingUp, 
  Brain, 
  Bluetooth, 
  CheckCircle2, 
  Battery, 
  Settings, 
  ChevronRight, 
  FileText, 
  RefreshCw,
  Smartphone,
  Zap,
  Calendar as CalendarIcon,
  Clock,
  MessageSquare,
  Send,
  X,
  LogOut,
  Lock,
  Link2,
  Bell,
  Unlink,
  ChevronLeft,
  Camera,
  Utensils,
  BrainCircuit,
  Wifi,
  Signal
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area } from 'recharts';

// --- 模拟头像 (使用您指定的网络图片) ---
const USER_AVATAR = "https://qijiashao.github.io/images/qijia_new_small.png";

// --- 模拟数据 ---
// 初始数据 (06:00 - 21:00)
const initialTrendDataDay = [
  { time: '06:00', glucose: 4.2, ketone: 0.1, blood: 0, albumin: 10 },
  { time: '09:00', glucose: 5.8, ketone: 0.2, blood: 0, albumin: 12 },
  { time: '12:00', glucose: 8.5, ketone: 1.5, blood: 1, albumin: 25 },
  { time: '15:00', glucose: 6.1, ketone: 0.8, blood: 0, albumin: 18 },
  { time: '18:00', glucose: 5.5, ketone: 0.3, blood: 0, albumin: 15 },
  { time: '21:00', glucose: 5.2, ketone: 0.1, blood: 0, albumin: 12 },
];

// 刷新后的新数据 (12:00 - 次日 09:00)
const updatedTrendDataDay = [
  { time: '12:00', glucose: 8.5, ketone: 1.5, blood: 1, albumin: 25 },
  { time: '15:00', glucose: 6.1, ketone: 0.8, blood: 0, albumin: 18 },
  { time: '18:00', glucose: 5.5, ketone: 0.3, blood: 0, albumin: 15 },
  { time: '21:00', glucose: 5.2, ketone: 0.1, blood: 0, albumin: 12 },
  { time: '00:00', glucose: 4.8, ketone: 0.1, blood: 0, albumin: 11 }, // 新增
  { time: '03:00', glucose: 4.6, ketone: 0.0, blood: 0, albumin: 10 }, // 新增
  { time: '06:00', glucose: 5.1, ketone: 0.1, blood: 0, albumin: 13 }, // 新增
  { time: '09:00', glucose: 6.3, ketone: 0.2, blood: 0, albumin: 14 }, // 最新
];

const trendDataWeek = [
  { time: 'Mon', glucose: 5.2, ketone: 0.1, blood: 0, albumin: 11 },
  { time: 'Tue', glucose: 5.5, ketone: 0.2, blood: 0, albumin: 13 },
  { time: 'Wed', glucose: 6.2, ketone: 0.1, blood: 0, albumin: 12 },
  { time: 'Thu', glucose: 5.8, ketone: 0.3, blood: 0, albumin: 15 },
  { time: 'Fri', glucose: 5.4, ketone: 0.1, blood: 0, albumin: 10 },
  { time: 'Sat', glucose: 6.8, ketone: 0.5, blood: 0, albumin: 20 },
  { time: 'Sun', glucose: 5.3, ketone: 0.2, blood: 0, albumin: 12 },
];

const dailyLogs = [
  { 
    id: 1, time: '21:00', status: 'Normal', type: '睡前检测', 
    data: { glucose: 5.2, ketone: 0.1, blood: '阴性(-)', albumin: '12mg/L' }
  },
  { 
    id: 2, time: '18:00', status: 'Normal', type: '晚餐前', 
    data: { glucose: 5.5, ketone: 0.3, blood: '阴性(-)', albumin: '15mg/L' }
  },
  { 
    id: 3, time: '15:00', status: 'Warning', type: '午餐后', 
    data: { glucose: 6.1, ketone: 0.8, blood: '阴性(-)', albumin: '18mg/L' }
  },
  { 
    id: 4, time: '12:00', status: 'High Risk', type: '午餐检测', 
    data: { glucose: 8.5, ketone: 1.5, blood: '微量(+)', albumin: '25mg/L' }
  },
  { 
    id: 5, time: '09:00', status: 'Normal', type: '晨起空腹', 
    data: { glucose: 5.8, ketone: 0.2, blood: '阴性(-)', albumin: '12mg/L' }
  },
];

const initialChatMessages = [
  { id: 1, role: 'ai', text: '你好 Qijia，基于你今天的尿液检测数据，我发现你的餐后血糖波动较大。有什么我可以帮你的吗？' }
];

const quickPrompts = [
  "如何降低尿蛋白？",
  "分析今天的血糖趋势",
  "推荐明天的食谱",
  "潜血阳性是什么原因？"
];

// --- 通用组件 ---

// iPhone 15 顶部状态栏组件
const IPhoneStatusBar = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  };

  return (
    <div className="flex justify-between items-center px-6 pt-3 pb-2 text-black text-sm font-semibold bg-white/80 backdrop-blur-md z-50 sticky top-0">
      <div className="flex-1 pl-2 text-sm font-bold">{formatTime(time)}</div>
      {/* 灵动岛区域模拟 */}
      <div className="w-28 h-7 bg-black rounded-full absolute left-1/2 transform -translate-x-1/2 top-2"></div>
      <div className="flex items-center gap-1.5 flex-1 justify-end pr-2">
        <Signal size={16} fill="black" className="text-black"/>
        <Wifi size={16} />
        <div className="relative">
            <Battery size={20} className="text-black/40" />
            <div className="absolute top-1.5 left-0.5 w-3 h-2 bg-black rounded-sm"></div>
        </div>
      </div>
    </div>
  );
};

const Toggle = ({ active, onToggle }) => (
  <button 
    onClick={(e) => { e.stopPropagation(); onToggle(); }}
    className={`w-12 h-7 rounded-full transition-colors duration-300 relative ${active ? 'bg-green-500' : 'bg-gray-200'}`}
  >
    <div 
      className={`w-5 h-5 bg-white rounded-full shadow-md absolute top-1 transition-all duration-300 ${active ? 'translate-x-6' : 'translate-x-1'}`}
    ></div>
  </button>
);

// --- 视图组件 ---

// 1. 登录界面
const LoginScreen = ({ onLogin }) => (
  <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-blue-600 to-indigo-900 text-white p-6">
    <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-6 backdrop-blur-md shadow-xl">
      <Droplets size={48} className="text-white" />
    </div>
    <h1 className="text-3xl font-bold mb-2 tracking-wide">UroSmart AI</h1>
    <p className="text-blue-200 mb-10 text-sm">智能尿液健康监测系统</p>
    
    <div className="w-full max-w-sm space-y-4 animate-in slide-in-from-bottom-4 fade-in duration-700">
      <input 
        type="email" 
        defaultValue="qijia.shao@example.com"
        className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 backdrop-blur-sm transition-all"
      />
      <input 
        type="password" 
        placeholder="密码" 
        className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 backdrop-blur-sm transition-all"
      />
      <button 
        onClick={onLogin}
        className="w-full py-4 bg-white text-blue-700 font-bold rounded-xl shadow-lg hover:bg-blue-50 transition-all active:scale-95"
      >
        安全登录
      </button>
    </div>
  </div>
);

// 2. 配对界面
const PairingScreen = ({ onConnected }) => {
  const [status, setStatus] = useState('searching');

  useEffect(() => {
    const t1 = setTimeout(() => setStatus('connecting'), 1500);
    const t2 = setTimeout(() => setStatus('success'), 3500);
    const t3 = setTimeout(onConnected, 4500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onConnected]);

  return (
    <div className="flex flex-col items-center justify-center h-full bg-gray-50 p-6">
      <div className="relative mb-8">
        {status !== 'success' && (
          <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-20"></div>
        )}
        <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 shadow-2xl ${status === 'success' ? 'bg-green-500 scale-110' : 'bg-blue-600'}`}>
          {status === 'success' ? <CheckCircle2 size={48} color="white" /> : <Bluetooth size={48} color="white" />}
        </div>
      </div>
      <h2 className="text-xl font-bold text-gray-800">{status === 'success' ? '连接成功' : '正在连接设备...'}</h2>
    </div>
  );
};

// 3. 警告弹窗
const WarningModal = ({ type, onClose }) => {
  if (!type) return null;
  const content = {
    glycosuria: { color: 'bg-red-500', title: '高风险警告', msg: '尿糖浓度异常升高 (+++)', icon: <AlertTriangle size={48} className="text-white" /> },
    kidney: { color: 'bg-orange-500', title: '肾脏健康提示', msg: '检测到微量白蛋白', icon: <Activity size={48} className="text-white" /> },
    hematuria: { color: 'bg-yellow-500', title: '潜血反应提示', msg: '检测到微量红细胞', icon: <Droplets size={48} className="text-white" /> }
  };
  const data = content[type];
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl animate-in slide-in-from-bottom-10">
        <div className={`${data.color} p-6 flex flex-col items-center text-center`}>{data.icon}<h2 className="text-white text-xl font-bold mt-4">{data.title}</h2></div>
        <div className="p-6"><p className="text-lg font-bold text-gray-800 text-center mb-4">{data.msg}</p><button onClick={onClose} className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-bold">我知道了</button></div>
      </div>
    </div>
  );
};

// 4. 日志详情弹窗
const LogDetailModal = ({ log, onClose }) => {
  if (!log) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-sm p-6 animate-in fade-in">
      <div className="bg-white w-full max-w-xs rounded-2xl shadow-2xl p-6 relative animate-in zoom-in-95">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400"><X size={20} /></button>
        <div className="mb-4"><h3 className="text-lg font-bold">{log.type}</h3><p className="text-sm text-gray-500">{log.time} 检测结果</p></div>
        <div className="space-y-2">
          {Object.entries(log.data).map(([k, v]) => (
            <div key={k} className="flex justify-between p-2 bg-gray-50 rounded"><span className="text-sm font-medium capitalize">{k}</span><span className="font-bold text-blue-600">{v}</span></div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 5. 日历选择弹窗
const CalendarModal = ({ onClose, onSelect }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const changeMonth = (delta) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + delta);
    setCurrentDate(newDate);
  };

  const changeYear = (delta) => {
    const newDate = new Date(currentDate);
    newDate.setFullYear(newDate.getFullYear() + delta);
    setCurrentDate(newDate);
  };

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-sm p-6 animate-in fade-in">
      <div className="bg-white w-full max-w-xs rounded-3xl shadow-2xl p-4 relative animate-in zoom-in-95">
        <div className="flex justify-between items-center mb-4 px-2">
          <h3 className="font-bold text-lg">选择日期</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full"><X size={20} /></button>
        </div>
        
        {/* 年月切换 */}
        <div className="flex justify-between items-center mb-4 bg-gray-50 p-2 rounded-xl">
           <div className="flex items-center gap-1">
               <button onClick={() => changeYear(-1)} className="text-gray-400 hover:text-blue-600 text-xs font-bold p-1">&lt;&lt;</button>
               <button onClick={() => changeMonth(-1)} className="text-gray-400 hover:text-blue-600 text-xs font-bold p-1">&lt;</button>
           </div>
           <span className="text-sm font-bold text-gray-800">
             {currentDate.getFullYear()}年 {currentDate.getMonth() + 1}月
           </span>
           <div className="flex items-center gap-1">
               <button onClick={() => changeMonth(1)} className="text-gray-400 hover:text-blue-600 text-xs font-bold p-1">&gt;</button>
               <button onClick={() => changeYear(1)} className="text-gray-400 hover:text-blue-600 text-xs font-bold p-1">&gt;&gt;</button>
           </div>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2 text-center text-xs text-gray-400 font-bold">
          <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
        </div>
        <div className="grid grid-cols-7 gap-1">
           {/* 空白填充 */}
           {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} className="h-8 w-8"></div>
          ))}
          {/* 日期 */}
          {Array.from({length: daysInMonth}, (_, i) => i + 1).map(day => (
            <button 
              key={day} 
              onClick={() => onSelect(`${currentDate.getFullYear()}-${(currentDate.getMonth()+1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`)}
              className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium hover:bg-blue-50 hover:text-blue-600 ${day === new Date().getDate() ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-700'}`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- 主视图 ---

// 视图 A: 首页
const HomeView = ({ onShowWarning, navigateToTrends, trendData, onRefresh }) => {
  const latestData = trendData[trendData.length - 1];
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefreshClick = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      onRefresh();
      setIsRefreshing(false);
    }, 10000);
  };

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-500 pt-2">
      {/* Header */}
      <div className="bg-white pt-2 pb-4 px-6 rounded-b-[2rem] shadow-sm z-10 relative">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full p-0.5 border-2 border-blue-100 shadow-md overflow-hidden">
              <img src={USER_AVATAR} alt="User" className="w-full h-full object-cover rounded-full" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">首页</h2>
              <p className="text-gray-400 text-xs mt-0.5">Qijia, 下午好</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-green-50 text-green-600 px-3 py-1.5 rounded-full text-xs font-bold border border-green-100 shadow-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            设备已连接
          </div>
        </div>
        
        {/* AI 胶囊 */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-4 text-white shadow-lg flex items-center gap-4">
          <div className="bg-white/20 p-3 rounded-xl"><Zap size={24} className="text-yellow-300 fill-yellow-300" /></div>
          <div><div className="text-xs font-medium text-blue-100 mb-0.5">AI 今日洞察</div><div className="text-sm font-bold leading-tight">餐后血糖略高，建议晚餐后散步20分钟。</div></div>
        </div>
      </div>

      {/* 4大核心指标卡片 */}
      <div className="px-4 space-y-4">
        <div className="flex justify-between items-end ml-1">
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">实时监测数据 ({latestData.time})</h3>
          <button 
            onClick={handleRefreshClick}
            className="text-blue-600 hover:bg-blue-50 p-1.5 rounded-full transition-all active:scale-95"
          >
            <RefreshCw size={16} className={`${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
        
        <div 
          onClick={() => onShowWarning('glycosuria')}
          className="bg-white p-5 rounded-3xl shadow-md border-2 border-gray-200 active:scale-[0.98] transition-transform cursor-pointer relative overflow-hidden"
        >
          <div className="relative z-10 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="bg-red-100 p-3 rounded-2xl text-red-500"><Activity size={24} /></div>
              <div>
                <div className="text-xs text-gray-400 font-bold uppercase">Glucose</div>
                <div className="text-2xl font-black text-gray-800">{latestData.glucose} <span className="text-sm font-medium text-gray-400">mmol/L</span></div>
              </div>
            </div>
            <div className="text-right">
                {latestData.glucose > 6 ? 
                 <div className="text-xs font-bold text-red-500 bg-red-50 px-2 py-1 rounded-lg mb-1">需注意</div> :
                 <div className="text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-lg mb-1">正常</div>
                }
                <div className="text-[10px] text-gray-400">{latestData.time}</div>
            </div>
          </div>
          <div className="mt-4 relative h-2 w-full bg-gray-100 rounded-full overflow-hidden"><div style={{width: `${(latestData.glucose/10)*100}%`}} className="absolute left-0 top-0 h-full bg-gradient-to-r from-red-300 to-red-500 rounded-full"></div></div>
        </div>

        <div className="bg-white p-5 rounded-3xl shadow-md border-2 border-gray-200 flex justify-between items-center relative overflow-hidden">
           <div className="relative z-10 flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-2xl text-green-600"><CheckCircle2 size={24} /></div>
              <div>
                  <div className="text-xs text-gray-400 font-bold uppercase">Ketone</div>
                  <div className="text-2xl font-black text-gray-800">{latestData.ketone} <span className="text-sm font-medium text-gray-400">mmol/L</span></div>
              </div>
           </div>
           <div className="relative z-10 flex flex-col items-end"><span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">正常</span></div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div 
            onClick={() => onShowWarning('hematuria')}
            className="bg-white p-4 rounded-3xl shadow-md border-2 border-gray-200 active:scale-[0.98] transition-transform"
          >
             <div className="flex justify-between mb-3"><div className="bg-yellow-100 p-2 rounded-xl text-yellow-600"><Droplets size={20} /></div><AlertTriangle size={16} className="text-yellow-500" /></div>
             <div className="text-xs text-gray-400 font-bold uppercase">Blood</div>
             <div className="text-lg font-black text-gray-800">{latestData.blood === 0 ? 'Negative' : 'Trace +'}</div>
             <div className="mt-2 w-full bg-gray-100 h-1.5 rounded-full overflow-hidden"><div className="bg-yellow-400 w-[10%] h-full rounded-full"></div></div>
          </div>

          <div 
            onClick={() => onShowWarning('kidney')}
            className="bg-white p-4 rounded-3xl shadow-md border-2 border-gray-200 active:scale-[0.98] transition-transform"
          >
             <div className="flex justify-between mb-3"><div className="bg-orange-100 p-2 rounded-xl text-orange-600"><Activity size={20} /></div><ChevronRight size={16} className="text-gray-300" /></div>
             <div className="text-xs text-gray-400 font-bold uppercase">Albumin</div>
             <div className="text-lg font-black text-gray-800">{latestData.albumin} <span className="text-xs font-medium text-gray-400">mg/L</span></div>
             <div className="mt-2 w-full bg-gray-100 h-1.5 rounded-full overflow-hidden"><div style={{width: `${(latestData.albumin/50)*100}%`}} className="bg-orange-400 h-full rounded-full"></div></div>
          </div>
        </div>

        <button onClick={navigateToTrends} className="w-full bg-white p-4 rounded-2xl border-2 border-gray-200 flex items-center justify-between group shadow-sm hover:shadow-md transition-all">
           <div className="flex items-center gap-3"><div className="bg-blue-50 p-2.5 rounded-full text-blue-600"><TrendingUp size={20} /></div><div className="text-left"><div className="text-sm font-bold text-gray-800">查看历史趋势分析</div><div className="text-xs text-gray-400">包含3小时精细数据与每日日志</div></div></div>
           <ChevronRight size={20} className="text-gray-400 group-hover:text-blue-600" />
        </button>
      </div>
    </div>
  );
};

// 视图 B: 趋势
const TrendsView = ({ trendData }) => {
  const [timeRange, setTimeRange] = useState('day');
  const [selectedMetric, setSelectedMetric] = useState('all');
  const [selectedLog, setSelectedLog] = useState(null);
  const [date, setDate] = useState('2025-05-20');
  const [showCalendar, setShowCalendar] = useState(false);

  const chartData = timeRange === 'day' ? trendData : trendDataWeek;

  const metricsConfig = {
    glucose: { color: '#3b82f6', name: 'Glucose' },
    ketone: { color: '#10b981', name: 'Ketone' },
    blood: { color: '#f59e0b', name: 'Blood' },
    albumin: { color: '#f97316', name: 'Albumin' }
  };

  return (
    <div className="space-y-6 pb-24 animate-in fade-in slide-in-from-right-4 pt-2">
      <div className="bg-white pt-2 pb-4 px-4 shadow-sm z-10">
        <div className="flex justify-between items-end mb-4">
          <div><h2 className="text-2xl font-bold text-gray-800">趋势分析</h2><p className="text-gray-400 text-xs mt-1">全方位健康数据追踪</p></div>
          <button onClick={() => setShowCalendar(true)} className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-xl text-xs font-bold text-gray-600 active:scale-95 hover:bg-blue-50 hover:text-blue-600 transition-colors"><CalendarIcon size={14} /><span>{date}</span></button>
        </div>
        
        <div className="flex bg-gray-100 p-1 rounded-xl">
          {['Day', 'Week', 'Month'].map((t) => (
            <button 
              key={t}
              onClick={() => setTimeRange(t.toLowerCase())}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${timeRange === t.toLowerCase() ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white p-4 mx-4 rounded-3xl shadow-sm border-2 border-gray-100">
        <div className="flex overflow-x-auto gap-2 mb-4 pb-2 scrollbar-hide">
           <button onClick={() => setSelectedMetric('all')} className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border ${selectedMetric === 'all' ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-500 border-gray-200'}`}>全部</button>
           {Object.keys(metricsConfig).map(key => (
             <button 
               key={key}
               onClick={() => setSelectedMetric(key)}
               className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-colors ${selectedMetric === key ? 'text-white' : 'bg-white text-gray-500 border-gray-200'}`}
               style={{ backgroundColor: selectedMetric === key ? metricsConfig[key].color : '', borderColor: selectedMetric === key ? metricsConfig[key].color : '' }}
             >
               {key.charAt(0).toUpperCase() + key.slice(1)}
             </button>
           ))}
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#9ca3af'}} />
              <YAxis hide />
              <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}} />
              <Legend iconType="circle" wrapperStyle={{fontSize: '10px', paddingTop: '10px'}}/>
              {(selectedMetric === 'all' || selectedMetric === 'glucose') && <Line type="monotone" dataKey="glucose" name="Glucose" stroke={metricsConfig.glucose.color} strokeWidth={3} dot={false} />}
              {(selectedMetric === 'all' || selectedMetric === 'ketone') && <Line type="monotone" dataKey="ketone" name="Ketone" stroke={metricsConfig.ketone.color} strokeWidth={3} dot={false} />}
              {(selectedMetric === 'all' || selectedMetric === 'blood') && <Line type="monotone" dataKey="blood" name="Blood" stroke={metricsConfig.blood.color} strokeWidth={3} dot={false} />}
              {(selectedMetric === 'all' || selectedMetric === 'albumin') && <Line type="monotone" dataKey="albumin" name="Albumin" stroke={metricsConfig.albumin.color} strokeWidth={3} dot={false} />}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mx-4">
        <div className="flex items-center gap-2 mb-3"><FileText size={18} className="text-gray-700"/><h3 className="font-bold text-gray-800">每日日志</h3></div>
        <div className="space-y-3">
          {dailyLogs.map((log) => (
            <div key={log.id} onClick={() => setSelectedLog(log)} className="bg-white p-4 rounded-2xl shadow-sm border-2 border-gray-100 flex items-center justify-between active:scale-[0.98] transition-transform cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="text-xs font-bold text-gray-400 bg-gray-50 px-2 py-2 rounded-lg w-12 text-center">{log.time}</div>
                <div><p className="text-sm font-bold text-gray-800">{log.type}</p><p className="text-[10px] text-blue-500 mt-0.5">查看详情 &gt;</p></div>
              </div>
              <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${log.status === 'Normal' ? 'bg-green-50 text-green-600' : log.status === 'Warning' ? 'bg-yellow-50 text-yellow-600' : 'bg-red-50 text-red-600'}`}>{log.status}</div>
            </div>
          ))}
        </div>
      </div>

      <LogDetailModal log={selectedLog} onClose={() => setSelectedLog(null)} />
      {showCalendar && <CalendarModal onClose={() => setShowCalendar(false)} onSelect={(d) => { setDate(d); setShowCalendar(false); }} />}
    </div>
  );
};

// 视图 C (新增): AI 预测
const PredictionView = () => {
  return (
    <div className="space-y-6 pb-24 animate-in fade-in slide-in-from-right-4 pt-2">
       <div className="bg-white pt-2 pb-4 px-6 shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-2 text-purple-600 mb-1"><BrainCircuit size={24} /><h2 className="text-xl font-bold text-gray-800">AI 智能预测</h2></div>
        <p className="text-xs text-gray-400">基于大数据的未来健康推演</p>
      </div>

      <div className="px-4 space-y-6">
         {/* 饮食建议卡片 */}
         <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-5 text-white shadow-lg mx-1">
            <div className="flex items-start gap-3 mb-3"><div className="bg-white/20 p-2 rounded-full"><Utensils size={20} className="text-white" /></div><h3 className="font-bold text-lg">今日深度饮食建议</h3></div>
            <div className="bg-white/10 rounded-xl p-4 text-sm leading-relaxed font-medium backdrop-blur-sm">
              <p className="mb-2">📊 <span className="opacity-80">数据分析：</span> 午餐后血糖升高。</p>
              <p>🥗 <span className="opacity-80">建议食谱：</span> 晚餐请替换精米白面为藜麦，多吃蔬菜，避免甜食。</p>
            </div>
        </div>

        {/* 预测图表 */}
        <div className="bg-white p-5 rounded-3xl shadow-md border-2 border-gray-100">
           <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-800">未来24小时风险预测</h3>
              <span className="text-xs bg-purple-50 text-purple-600 px-2 py-1 rounded-lg font-bold">低风险</span>
           </div>
           <div className="h-48 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={[
                 {name: 'Now', risk: 10}, {name: '+4h', risk: 20}, {name: '+8h', risk: 15},
                 {name: '+12h', risk: 30}, {name: '+16h', risk: 25}, {name: '+20h', risk: 10}, {name: '+24h', risk: 5}
               ]}>
                 <defs>
                   <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#8884d8" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6"/>
                 <XAxis dataKey="name" tick={{fontSize: 10}} axisLine={false} tickLine={false}/>
                 <Tooltip />
                 <Area type="monotone" dataKey="risk" stroke="#8884d8" fillOpacity={1} fill="url(#colorRisk)" />
               </AreaChart>
             </ResponsiveContainer>
           </div>
           <p className="text-xs text-gray-400 mt-2 text-center">AI 模型预测未来尿糖风险呈平稳下降趋势</p>
        </div>

        {/* 更多建议 */}
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
              <div className="flex items-center gap-2 mb-2 text-blue-600"><Activity size={18}/><span className="font-bold text-xs">运动推荐</span></div>
              <p className="text-sm font-bold text-gray-700">慢跑 30 分钟</p>
           </div>
           <div className="bg-green-50 p-4 rounded-2xl border border-green-100">
              <div className="flex items-center gap-2 mb-2 text-green-600"><Clock size={18}/><span className="font-bold text-xs">最佳睡眠</span></div>
              <p className="text-sm font-bold text-gray-700">22:30 入睡</p>
           </div>
        </div>
      </div>
    </div>
  );
};

// 视图 D: AI 对话
const AIChatView = () => {
  const [messages, setMessages] = useState(initialChatMessages);
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef(null);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    const newMsg = { id: messages.length + 1, role: 'user', text: inputValue };
    setMessages([...messages, newMsg]);
    setInputValue('');
    setTimeout(() => {
      setMessages(prev => [...prev, { id: prev.length + 1, role: 'ai', text: '这是一个模拟的 AI 回复。' }]);
    }, 1000);
  };

  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  return (
    <div className="flex flex-col h-full pb-20 bg-gray-50">
      <div className="bg-white pt-2 pb-4 px-6 shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-2 text-purple-600 mb-1"><MessageSquare size={20} /><h2 className="text-lg font-bold">AI 健康助手</h2></div>
        <p className="text-xs text-gray-400">基于您的尿液数据提供实时建议</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <div className="space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white text-gray-700 rounded-bl-none border border-gray-100'}`}>{msg.text}</div>
            </div>
          ))}
          <div ref={scrollRef} />
        </div>
      </div>

      <div className="bg-white p-4 border-t border-gray-100 absolute bottom-20 w-full z-20">
        <div className="flex gap-2 overflow-x-auto mb-3 pb-1 scrollbar-hide">
          {quickPrompts.map((prompt, idx) => (
            <button key={idx} onClick={() => setInputValue(prompt)} className="bg-gray-100 text-gray-600 text-xs px-3 py-2 rounded-full whitespace-nowrap hover:bg-gray-200 font-medium">{prompt}</button>
          ))}
        </div>
        <div className="flex gap-2">
          <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()} placeholder="输入您的问题..." className="flex-1 bg-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all" />
          <button onClick={handleSend} className="bg-purple-600 text-white p-3 rounded-xl shadow-lg active:scale-95 transition-transform"><Send size={20} /></button>
        </div>
      </div>
    </div>
  );
};

// 视图 E: 用户基本信息编辑页
const UserInfoEditView = ({ onBack }) => {
  return (
    <div className="bg-gray-50 min-h-screen animate-in slide-in-from-right pt-2">
      <div className="bg-white p-6 pt-2 shadow-sm flex items-center gap-4 sticky top-0 z-10">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full"><ChevronLeft size={24} /></button>
        <h2 className="text-xl font-bold text-gray-800">个人基本信息</h2>
      </div>
      <div className="p-6 space-y-6">
        <div className="flex flex-col items-center mb-8">
          <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-lg relative">
            <img src={USER_AVATAR} alt="User" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
              <Camera className="text-white" />
            </div>
          </div>
          <p className="text-sm text-blue-600 font-bold mt-3">更换头像</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm space-y-4">
          <div className="border-b border-gray-50 pb-4">
            <label className="text-xs font-bold text-gray-400 uppercase block mb-1">昵称</label>
            <input type="text" defaultValue="Qijia SHAO" className="w-full font-bold text-gray-800 text-lg outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div className="border-b border-gray-50 pb-4">
               <label className="text-xs font-bold text-gray-400 uppercase block mb-1">性别</label>
               <select className="w-full font-bold text-gray-800 text-lg outline-none bg-transparent"><option>Male</option><option>Female</option></select>
             </div>
             <div className="border-b border-gray-50 pb-4">
               <label className="text-xs font-bold text-gray-400 uppercase block mb-1">年龄</label>
               <input type="number" defaultValue="28" className="w-full font-bold text-gray-800 text-lg outline-none" />
             </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div>
               <label className="text-xs font-bold text-gray-400 uppercase block mb-1">身高 (cm)</label>
               <input type="number" defaultValue="178" className="w-full font-bold text-gray-800 text-lg outline-none" />
             </div>
             <div>
               <label className="text-xs font-bold text-gray-400 uppercase block mb-1">体重 (kg)</label>
               <input type="number" defaultValue="71" className="w-full font-bold text-gray-800 text-lg outline-none" />
             </div>
          </div>
        </div>
        <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex items-center gap-4">
          <div className="bg-blue-100 p-2 rounded-full text-blue-600"><Activity size={20}/></div>
          <div><p className="text-xs text-blue-400 font-bold uppercase">BMI 指数</p><p className="text-xl font-black text-blue-700">22.4 <span className="text-sm font-medium text-blue-400">正常</span></p></div>
        </div>
      </div>
    </div>
  );
};

// 视图 F: 我的 (Profile)
const ProfileView = ({ onLogout, onEditInfo }) => {
  const [healthReminder, setHealthReminder] = useState(true);
  const [appleHealth, setAppleHealth] = useState(false);

  const ListItem = ({ icon: Icon, label, action, color = "text-gray-600", danger = false }) => (
    <div className="p-4 flex items-center justify-between active:bg-gray-50 transition-colors cursor-pointer border-b border-gray-50 last:border-0">
      <div className="flex items-center gap-4">
        <div className={`p-2 rounded-full ${danger ? 'bg-red-50' : 'bg-gray-100'}`}><Icon size={18} className={danger ? 'text-red-500' : color} /></div>
        <span className={`text-sm font-medium ${danger ? 'text-red-500' : 'text-gray-700'}`}>{label}</span>
      </div>
      {action}
    </div>
  );

  return (
    <div className="space-y-4 pb-24 animate-in fade-in slide-in-from-right-4 bg-gray-50 min-h-screen pt-2">
      {/* 头部卡片 (可点击) */}
      <div onClick={onEditInfo} className="bg-white p-8 rounded-b-[3rem] shadow-sm flex flex-col items-center mb-2 cursor-pointer active:opacity-90 transition-opacity group">
        <div className="relative">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-xl overflow-hidden">
             <img src={USER_AVATAR} alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 bg-blue-500 border-2 border-white p-1 rounded-full text-white group-hover:scale-110 transition-transform">
            <Settings size={12} />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-800 mt-4 flex items-center gap-2">Qijia SHAO <ChevronRight size={18} className="text-gray-300"/></h2>
        <div className="flex items-center gap-4 mt-3 text-sm font-medium text-gray-500">
          <div className="bg-gray-100 px-3 py-1 rounded-full">Male</div>
          <div className="bg-gray-100 px-3 py-1 rounded-full">28 yrs</div>
          <div className="bg-gray-100 px-3 py-1 rounded-full">BMI 22.4</div>
        </div>
      </div>

      <div className="px-4 space-y-4">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-gray-50 px-5 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">设备管理</div>
          <ListItem icon={Battery} label="设备电量" action={<span className="text-sm font-bold text-green-500">82%</span>} color="text-green-600" />
          <ListItem icon={Unlink} label="解除设备配对" action={<ChevronRight size={16} className="text-gray-300" />} color="text-gray-600" />
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-gray-50 px-5 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">偏好与通知</div>
          <ListItem icon={Bell} label="健康检测提醒" action={<Toggle active={healthReminder} onToggle={() => setHealthReminder(!healthReminder)}/>} color="text-yellow-500" />
          <ListItem icon={Activity} label="连接 Apple Health" action={<Toggle active={appleHealth} onToggle={() => setAppleHealth(!appleHealth)}/>} color="text-red-500" />
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
           <div className="bg-gray-50 px-5 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">账户安全</div>
          <ListItem icon={Lock} label="更改密码" action={<ChevronRight size={16} className="text-gray-300" />} />
          <div onClick={onLogout} className="p-4 flex items-center justify-between active:bg-red-50 transition-colors cursor-pointer">
            <div className="flex items-center gap-4"><div className="p-2 rounded-full bg-red-50"><LogOut size={18} className="text-red-500" /></div><span className="text-sm font-medium text-red-500">退出登录</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 主 App 组件 ---
export default function App() {
  const [currentView, setCurrentView] = useState('login'); 
  const [activeTab, setActiveTab] = useState('dashboard');
  const [warningType, setWarningType] = useState(null);
  // 将数据状态提升至 App
  const [currentTrendData, setCurrentTrendData] = useState(initialTrendDataDay);

  // 刷新数据函数
  const handleRefreshData = () => {
    // 这里使用硬编码的更新数据来确保完全符合您要求的 "12:00 - 新的9:00"
    // 在实际应用中，这里会是 API 请求
    setCurrentTrendData(updatedTrendDataDay);
  };

  const renderContent = () => {
    switch(currentView) {
      case 'login': return <LoginScreen onLogin={() => setCurrentView('pairing')} />;
      case 'pairing': return <PairingScreen onConnected={() => { setCurrentView('main'); setActiveTab('dashboard'); }} />;
      case 'userInfo': return <UserInfoEditView onBack={() => setCurrentView('main')} />;
      case 'main':
        switch(activeTab) {
          case 'dashboard': return (
            <HomeView 
              onShowWarning={setWarningType} 
              navigateToTrends={() => setActiveTab('trends')} 
              trendData={currentTrendData} 
              onRefresh={handleRefreshData} 
            />
          );
          case 'trends': return <TrendsView trendData={currentTrendData} />;
          case 'prediction': return <PredictionView />;
          case 'chat': return <AIChatView />;
          case 'profile': return <ProfileView onLogout={() => setCurrentView('login')} onEditInfo={() => setCurrentView('userInfo')} />;
          default: return (
            <HomeView 
              onShowWarning={setWarningType} 
              trendData={currentTrendData}
              onRefresh={handleRefreshData}
            />
          );
        }
      default: return <LoginScreen />;
    }
  };

  // 导航按钮样式辅助
  const NavButton = ({ tab, icon: Icon, label, isCentral = false }) => {
    const isActive = activeTab === tab;
    if (isCentral) {
      return (
        <div className="relative -top-8">
          <button 
            onClick={() => setActiveTab(tab)} 
            className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl shadow-purple-200 transition-transform active:scale-90 ${isActive ? 'bg-gradient-to-br from-purple-600 to-indigo-600 text-white ring-4 ring-white' : 'bg-gray-800 text-white ring-4 ring-white'}`}
          >
            <Icon size={28} className="text-white" strokeWidth={2} />
          </button>
          <div className="absolute -bottom-4 w-full text-center text-[10px] font-bold text-gray-400">{label}</div>
        </div>
      );
    }
    return (
      <button 
        onClick={() => setActiveTab(tab)} 
        className={`flex-1 flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-blue-600' : 'text-gray-300 hover:text-gray-400'}`}
      >
        <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
        <span className="text-[10px] font-bold">{label}</span>
      </button>
    );
  };

  return (
    <div className="w-full h-screen bg-gray-100 flex items-center justify-center">
        {/* iPhone 15 容器模拟 (圆角、边框、阴影) */}
        <div className="w-full h-full max-w-[393px] max-h-[852px] bg-gray-50 font-sans overflow-hidden relative shadow-2xl rounded-[40px] border-8 border-gray-900 flex flex-col">
        
        {/* 顶部状态栏 (仅在主视图和非全屏页面显示，登录页一般全屏但为了美观也加上) */}
        <IPhoneStatusBar />

        {warningType && <WarningModal type={warningType} onClose={() => setWarningType(null)} />}
        
        <div className="flex-1 overflow-y-auto scrollbar-hide pb-safe">
            {renderContent()}
        </div>
        
        {currentView === 'main' && (
            <div className="bg-white border-t border-gray-100 px-2 py-3 flex justify-between items-end absolute bottom-0 w-full z-50 shadow-[0_-8px_30px_rgba(0,0,0,0.04)] rounded-t-3xl h-[80px] pb-5">
            <NavButton tab="dashboard" icon={Home} label="首页" />
            <NavButton tab="trends" icon={TrendingUp} label="趋势" />
            <NavButton tab="prediction" icon={BrainCircuit} label="AI预测" isCentral={true} />
            <NavButton tab="chat" icon={MessageSquare} label="AI对话" />
            <NavButton tab="profile" icon={User} label="我的" />
            </div>
        )}

        {/* 底部 Home Indicator 模拟 */}
        <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-black rounded-full z-[60]"></div>
        </div>
    </div>
  );
}
