import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  CheckCircle,
  XCircle,
  Clock,
  Brain,
  Target,
  Zap,
  BookOpen,
  Users,
  AlertTriangle,
  TrendingUp,
  Moon,
  Coffee,
  Lightbulb,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { successGuideSections } from '@/data/enpData';

export function SuccessGuide() {
  const [activeSection, setActiveSection] = useState<string>(successGuideSections[0].id);

  const activeContent = successGuideSections.find((s) => s.id === activeSection);

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">
              Comprehensive Guide
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-3">
              How to Succeed in the First Preparatory Year
            </h1>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              A serious, practical, and ambitious guide for students who want to thrive, not just survive.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <ScrollReveal delay={0.1} className="lg:col-span-1">
            <div className="glass-card rounded-xl p-4 sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
              <h3 className="font-serif text-sm font-semibold text-white uppercase tracking-wider mb-4 px-2">
                Contents
              </h3>
              <nav className="space-y-1">
                {successGuideSections.map((section, index) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all ${
                      activeSection === section.id
                        ? 'bg-primary/20 text-white border border-primary/30'
                        : 'text-muted-foreground hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span className="text-primary/60 text-xs mr-2">{index + 1}.</span>
                    {section.title}
                  </button>
                ))}
              </nav>
            </div>
          </ScrollReveal>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Section Header */}
                <div className="mb-8">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                    {activeContent?.title}
                  </h2>
                  <div className="w-20 h-1 bg-primary/50 rounded-full mt-4" />
                </div>

                {/* Section Content */}
                <div className="glass-card rounded-xl p-6 sm:p-8">
                  <div className="prose prose-invert max-w-none">
                    {activeContent?.content.split('\n\n').map((paragraph, idx) => {
                      // Handle bold text
                      if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                        return (
                          <h3 key={idx} className="font-serif text-lg font-semibold text-white mt-6 mb-3">
                            {paragraph.replace(/\*\*/g, '')}
                          </h3>
                        );
                      }

                      // Handle bullet points
                      if (paragraph.includes('\n- ')) {
                        const [intro, ...items] = paragraph.split('\n- ');
                        return (
                          <div key={idx} className="mb-6">
                            {intro && <p className="text-muted-foreground mb-3">{intro}</p>}
                            <ul className="space-y-2">
                              {items.map((item, itemIdx) => (
                                <li key={itemIdx} className="flex items-start gap-3">
                                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                                  <span className="text-muted-foreground text-sm">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      }

                      // Regular paragraph
                      return (
                        <p key={idx} className="text-muted-foreground leading-relaxed mb-4">
                          {paragraph}
                        </p>
                      );
                    })}
                  </div>
                </div>

                {/* Visual Elements for Specific Sections */}
                {activeSection === 'mindset' && <MindsetDiagram />}
                {activeSection === 'time-management' && <WeeklyPlanner />}
                {activeSection === 'study-mathematics' && <StudyMethodDiagram subject="math" />}
                {activeSection === 'study-physics' && <StudyMethodDiagram subject="physics" />}
                {activeSection === 'td-sheets' && <TDProcessDiagram />}
                {activeSection === 'consistency' && <ConsistencyGraph />}
                {activeSection === 'health' && <HealthDiagram />}
                {activeSection === 'common-mistakes' && <MistakesComparison />}
                {activeSection === 'weekly-plan' && <WeeklySchedule />}
                {activeSection === 'daily-session' && <PomodoroDiagram />}
                {activeSection === 'comeback-plan' && <ComebackTimeline />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

// Visual Diagram Components

function MindsetDiagram() {
  const mindsets = [
    { icon: Target, label: 'Embrace the Struggle', desc: 'Difficulty means growth' },
    { icon: TrendingUp, label: 'Long-term Thinking', desc: 'Build for the future' },
    { icon: Clock, label: 'Consistency', desc: 'Small daily actions' },
    { icon: Brain, label: 'Active Learning', desc: 'Solve, explain, question' },
  ];

  return (
    <ScrollReveal delay={0.2}>
      <div className="mt-8 glass-card rounded-xl p-6">
        <h3 className="font-serif text-lg font-semibold text-white mb-6 text-center">
          The Right Mindset Framework
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {mindsets.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-4 rounded-lg bg-white/5"
            >
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="text-white text-sm font-medium">{item.label}</h4>
              <p className="text-muted-foreground text-xs mt-1">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}

function WeeklyPlanner() {
  return (
    <ScrollReveal delay={0.2}>
      <div className="mt-8 glass-card rounded-xl p-6">
        <h3 className="font-serif text-lg font-semibold text-white mb-6 text-center">
          Weekly Time Allocation
        </h3>
        <div className="space-y-4">
          {[
            { label: 'Classes & TD', hours: 25, color: 'bg-blue-500' },
            { label: 'Self-Study', hours: 30, color: 'bg-green-500' },
            { label: 'Review & Practice', hours: 10, color: 'bg-yellow-500' },
            { label: 'Rest & Sleep', hours: 56, color: 'bg-purple-500' },
            { label: 'Other Activities', hours: 47, color: 'bg-gray-500' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-4">
              <span className="text-muted-foreground text-sm w-32">{item.label}</span>
              <div className="flex-1 h-6 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.hours / 168) * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className={`h-full ${item.color} rounded-full`}
                />
              </div>
              <span className="text-white text-sm w-16 text-right">{item.hours}h</span>
            </div>
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}

function StudyMethodDiagram({ subject }: { subject: string }) {
  const steps = [
    { icon: BookOpen, label: 'Understand', desc: 'Grasp the concept' },
    { icon: CheckCircle, label: 'Practice', desc: 'Solve problems' },
    { icon: Users, label: 'Explain', desc: 'Teach others' },
    { icon: TrendingUp, label: 'Review', desc: 'Reinforce learning' },
  ];

  return (
    <ScrollReveal delay={0.2}>
      <div className="mt-8 glass-card rounded-xl p-6">
        <h3 className="font-serif text-lg font-semibold text-white mb-6 text-center">
          Effective {subject === 'math' ? 'Mathematics' : 'Physics'} Study Cycle
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-4">
          {steps.map((step, index) => (
            <div key={step.label} className="flex items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.15 }}
                className="flex flex-col items-center p-4 rounded-lg bg-white/5 w-28"
              >
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mb-2">
                  <step.icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="text-white text-xs font-medium text-center">{step.label}</h4>
                <p className="text-muted-foreground text-[10px] mt-1 text-center">{step.desc}</p>
              </motion.div>
              {index < steps.length - 1 && (
                <ChevronRight className="w-5 h-5 text-muted-foreground mx-2 hidden sm:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}

function TDProcessDiagram() {
  return (
    <ScrollReveal delay={0.2}>
      <div className="mt-8 glass-card rounded-xl p-6">
        <h3 className="font-serif text-lg font-semibold text-white mb-6 text-center">
          The TD Learning Loop
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { step: '1', label: 'Prepare', desc: 'Attempt problems before class' },
            { step: '2', label: 'Attend', desc: 'Focus, ask questions, take notes' },
            { step: '3', label: 'Review', desc: 'Study corrections, solve again' },
          ].map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-5 rounded-lg bg-white/5 relative"
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">
                {item.step}
              </div>
              <h4 className="text-white text-sm font-medium mt-2">{item.label}</h4>
              <p className="text-muted-foreground text-xs mt-2">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}

function ConsistencyGraph() {
  return (
    <ScrollReveal delay={0.2}>
      <div className="mt-8 glass-card rounded-xl p-6">
        <h3 className="font-serif text-lg font-semibold text-white mb-6 text-center">
          Consistency vs. Cramming
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <h4 className="text-green-400 font-medium text-sm">Consistent Study</h4>
            </div>
            <div className="h-24 flex items-end gap-1">
              {[30, 35, 40, 45, 50, 55, 60, 65, 70, 75].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.05 }}
                  className="flex-1 bg-green-500/60 rounded-t"
                />
              ))}
            </div>
            <p className="text-muted-foreground text-xs mt-3">
              2 hours daily = 200 hours over 100 days. Knowledge compounds.
            </p>
          </div>
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <h4 className="text-red-400 font-medium text-sm">Last-Minute Cramming</h4>
            </div>
            <div className="h-24 flex items-end gap-1">
              {[5, 5, 5, 5, 5, 5, 5, 5, 5, 80].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.05 }}
                  className={`flex-1 rounded-t ${i === 9 ? 'bg-red-500/60' : 'bg-red-500/20'}`}
                />
              ))}
            </div>
            <p className="text-muted-foreground text-xs mt-3">
              50 hours in one week. Short-term memory only. High stress.
            </p>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

function HealthDiagram() {
  return (
    <ScrollReveal delay={0.2}>
      <div className="mt-8 glass-card rounded-xl p-6">
        <h3 className="font-serif text-lg font-semibold text-white mb-6 text-center">
          The Student Health Triangle
        </h3>
        <div className="flex flex-wrap justify-center gap-6">
          {[
            { icon: Moon, label: 'Sleep', desc: '7-8 hours', color: 'bg-indigo-500' },
            { icon: Coffee, label: 'Nutrition', desc: 'Balanced diet', color: 'bg-green-500' },
            { icon: Zap, label: 'Exercise', desc: '20 min daily', color: 'bg-yellow-500' },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-5 rounded-lg bg-white/5 w-32"
            >
              <div className={`w-12 h-12 rounded-full ${item.color}/20 flex items-center justify-center mx-auto mb-3`}>
                <item.icon className={`w-6 h-6 ${item.color.replace('bg-', 'text-')}`} />
              </div>
              <h4 className="text-white text-sm font-medium">{item.label}</h4>
              <p className="text-muted-foreground text-xs mt-1">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}

function MistakesComparison() {
  const mistakes = [
    { do: 'Active problem solving', avoid: 'Passive reading', icon: Lightbulb },
    { do: 'Deep focus sessions', avoid: 'Multitasking', icon: Target },
    { do: 'Attend all TDs prepared', avoid: 'Skipping TD sessions', icon: CheckCircle },
    { do: 'Focus on your progress', avoid: 'Comparing to others', icon: TrendingUp },
  ];

  return (
    <ScrollReveal delay={0.2}>
      <div className="mt-8 glass-card rounded-xl p-6">
        <h3 className="font-serif text-lg font-semibold text-white mb-6 text-center">
          Do This / Avoid This
        </h3>
        <div className="space-y-3">
          {mistakes.map((item, index) => (
            <motion.div
              key={item.do}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="flex items-center gap-3 p-3 rounded-lg bg-green-500/10">
                <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                <span className="text-green-400 text-sm">{item.do}</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-red-500/10">
                <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                <span className="text-red-400 text-sm">{item.avoid}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}

function WeeklySchedule() {
  const schedule = [
    { day: 'Mon-Fri', morning: 'Classes', afternoon: 'TD + Review', evening: '3-4h Study' },
    { day: 'Saturday', morning: '4h Focus Study', afternoon: 'Weekly Review', evening: 'Rest' },
    { day: 'Sunday', morning: '3h Study + Plan', afternoon: 'Free Time', evening: 'Early Sleep' },
  ];

  return (
    <ScrollReveal delay={0.2}>
      <div className="mt-8 glass-card rounded-xl p-6">
        <h3 className="font-serif text-lg font-semibold text-white mb-6 text-center">
          Sample Weekly Schedule
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left text-muted-foreground text-xs py-2">Day</th>
                <th className="text-left text-muted-foreground text-xs py-2">Morning</th>
                <th className="text-left text-muted-foreground text-xs py-2">Afternoon</th>
                <th className="text-left text-muted-foreground text-xs py-2">Evening</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((row, index) => (
                <motion.tr
                  key={row.day}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-b border-white/5 last:border-0"
                >
                  <td className="py-3 text-white text-sm font-medium">{row.day}</td>
                  <td className="py-3 text-muted-foreground text-sm">{row.morning}</td>
                  <td className="py-3 text-muted-foreground text-sm">{row.afternoon}</td>
                  <td className="py-3 text-muted-foreground text-sm">{row.evening}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ScrollReveal>
  );
}

function PomodoroDiagram() {
  return (
    <ScrollReveal delay={0.2}>
      <div className="mt-8 glass-card rounded-xl p-6">
        <h3 className="font-serif text-lg font-semibold text-white mb-6 text-center">
          Pomodoro Technique
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-2">
          {[1, 2, 3, 4].map((cycle) => (
            <div key={cycle} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary/30">
                  <span className="text-primary font-serif font-bold">25</span>
                </div>
                <span className="text-muted-foreground text-[10px] mt-1">Work</span>
              </div>
              <div className="flex flex-col items-center mx-1">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <span className="text-muted-foreground text-xs">5</span>
                </div>
                <span className="text-muted-foreground text-[10px] mt-1">Rest</span>
              </div>
            </div>
          ))}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-purple-500/20 flex items-center justify-center border-2 border-purple-500/30">
              <span className="text-purple-400 font-serif font-bold">15-30</span>
            </div>
            <span className="text-muted-foreground text-[10px] mt-1">Long Break</span>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

function ComebackTimeline() {
  const phases = [
    { days: 'Days 1-7', focus: 'Assessment & Foundation', color: 'bg-yellow-500' },
    { days: 'Days 8-14', focus: 'Core Content', color: 'bg-orange-500' },
    { days: 'Days 15-21', focus: 'Practice & Integration', color: 'bg-blue-500' },
    { days: 'Days 22-30', focus: 'Exam Preparation', color: 'bg-green-500' },
  ];

  return (
    <ScrollReveal delay={0.2}>
      <div className="mt-8 glass-card rounded-xl p-6">
        <h3 className="font-serif text-lg font-semibold text-white mb-6 text-center">
          30-Day Comeback Plan
        </h3>
        <div className="relative">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/10 -translate-y-1/2" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.days}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className={`w-4 h-4 rounded-full ${phase.color} mx-auto mb-3 relative z-10`} />
                <div className="text-center p-3 rounded-lg bg-white/5">
                  <span className={`${phase.color.replace('bg-', 'text-')} text-xs font-medium`}>
                    {phase.days}
                  </span>
                  <p className="text-white text-xs mt-1">{phase.focus}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
