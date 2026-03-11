import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  FileText,
  CheckCircle,
  ExternalLink,
  MessageCircle,
  ChevronDown,
  Calculator,
  FlaskConical,
  Monitor,
  AlertCircle,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { AnimatedProgress, StarRating } from '@/components/AnimatedProgress';
import { SubjectIcon } from '@/components/SubjectIcon';
import { subjects, type Subject } from '@/data/enpData';

const categoryIcons: Record<string, React.ElementType> = {
  mathematics: Calculator,
  physics: FlaskConical,
  chemistry: FlaskConical,
  informatics: Monitor,
};

const categoryLabels: Record<string, string> = {
  mathematics: 'Mathematics',
  physics: 'Physics',
  chemistry: 'Chemistry',
  informatics: 'Informatics',
};

export function Resources() {
  const [activeCategory, setActiveCategory] = useState<string>('mathematics');
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);

  const categories = ['mathematics', 'physics', 'chemistry', 'informatics'];

  const filteredSubjects = subjects.filter((s) => s.category === activeCategory);

  const toggleSubject = (subjectId: string) => {
    setExpandedSubject(expandedSubject === subjectId ? null : subjectId);
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">
              First Year Preparatory
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-3">
              1CPST Resources
            </h1>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Lessons, TDs with solutions, curated advice, and YouTube channels reviewed by our team.
            </p>
            <p className="text-muted-foreground/80 text-sm mt-4 max-w-3xl mx-auto leading-relaxed">
              This section helps first-year students find reliable materials. Each subject includes 
              Google Drive links for courses and TDs, Discord channels for corrections, recommended 
              YouTube channels with ratings, and practical study advice from students who have succeeded.
            </p>
          </div>
        </ScrollReveal>

        {/* Category Tabs */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => {
              const Icon = categoryIcons[category];
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setExpandedSubject(null);
                  }}
                  className={`flex items-center gap-2 px-5 py-3 rounded-lg font-medium text-sm transition-all ${
                    isActive
                      ? 'bg-primary/20 text-primary border border-primary/30'
                      : 'bg-white/5 text-muted-foreground border border-transparent hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {categoryLabels[category]}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Subjects List */}
        <div className="space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {filteredSubjects.map((subject, index) => (
                <SubjectCard
                  key={subject.id}
                  subject={subject}
                  isExpanded={expandedSubject === subject.id}
                  onToggle={() => toggleSubject(subject.id)}
                  index={index}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

interface SubjectCardProps {
  subject: Subject;
  isExpanded: boolean;
  onToggle: () => void;
  index: number;
}

function SubjectCard({ subject, isExpanded, onToggle, index }: SubjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-card rounded-xl overflow-hidden"
    >
      {/* Header - Always Visible */}
      <button
        onClick={onToggle}
        className="w-full p-6 flex items-center gap-6 text-left hover:bg-white/5 transition-colors"
      >
        {/* Icon */}
        <div className="flex-shrink-0">
          <SubjectIcon type={subject.iconType} size={56} />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="font-serif text-xl font-semibold text-white">{subject.title}</h3>
            <span
              className={`px-2 py-0.5 text-xs font-medium rounded ${
                subject.semester === 'S1'
                  ? 'bg-blue-500/20 text-blue-400'
                  : 'bg-green-500/20 text-green-400'
              }`}
            >
              {subject.semester}
            </span>
            <span className="px-2 py-0.5 text-xs font-medium rounded bg-primary/20 text-primary">
              Coef: {subject.coefficient}
            </span>
          </div>
          <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
            {subject.shortDescription}
          </p>
        </div>

        {/* Availability Indicators */}
        <div className="hidden sm:flex items-center gap-4 flex-shrink-0">
          {subject.hasCourses && (
            <div className="flex items-center gap-1.5 text-green-400 text-xs">
              <CheckCircle className="w-4 h-4" />
              <span>Courses</span>
            </div>
          )}
          {subject.hasTD && (
            <div className="flex items-center gap-1.5 text-green-400 text-xs">
              <CheckCircle className="w-4 h-4" />
              <span>TD</span>
            </div>
          )}
          {subject.youtubeChannels.length > 0 && (
            <div className="flex items-center gap-1.5 text-primary text-xs">
              <span>{subject.youtubeChannels.length} YouTube</span>
            </div>
          )}
        </div>

        {/* Expand Icon */}
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Expanded Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2 border-t border-white/10">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Description & Links */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Description */}
                  <div>
                    <h4 className="text-sm font-medium text-white mb-2">About this subject</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {subject.shortDescription}
                    </p>
                  </div>

                  {/* Resource Links */}
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={subject.driveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 text-green-400 text-sm font-medium rounded-lg border border-green-500/30 hover:bg-green-500/20 transition-colors"
                    >
                      <BookOpen className="w-4 h-4" />
                      Google Drive
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={subject.discordUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 text-indigo-400 text-sm font-medium rounded-lg border border-indigo-500/30 hover:bg-indigo-500/20 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Discord
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  {/* YouTube Channels */}
                  <div>
                    <h4 className="text-sm font-medium text-white mb-3">Recommended YouTube Channels</h4>
                    {subject.youtubeChannels.length > 0 ? (
                      <div className="space-y-4">
                        {subject.youtubeChannels.map((channel) => (
                          <div
                            key={channel.name}
                            className="glass-card rounded-lg p-4"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-4">
                              <div>
                                <a
                                  href={channel.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-white font-medium hover:text-primary transition-colors inline-flex items-center gap-2"
                                >
                                  {channel.name}
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                                <div className="mt-1">
                                  <StarRating stars={channel.stars} />
                                </div>
                              </div>
                              <div className="flex gap-6">
                                <AnimatedProgress
                                  value={channel.explanationScore}
                                  size={60}
                                  strokeWidth={5}
                                  label="Explanation"
                                />
                                <AnimatedProgress
                                  value={channel.exercisesScore}
                                  size={60}
                                  strokeWidth={5}
                                  label="Exercises"
                                />
                                <AnimatedProgress
                                  value={channel.solutionMethodScore}
                                  size={60}
                                  strokeWidth={5}
                                  label="Solutions"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="glass-card rounded-lg p-6 text-center">
                        <AlertCircle className="w-8 h-8 text-muted-foreground/50 mx-auto mb-2" />
                        <p className="text-muted-foreground text-sm">
                          No YouTube channels reviewed yet for this subject.
                        </p>
                        <p className="text-muted-foreground/60 text-xs mt-1">
                          Check back soon or suggest channels on Discord.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column - Advice */}
                <div>
                  <div className="glass-card rounded-lg p-5 h-full">
                    <div className="flex items-center gap-2 mb-4">
                      <FileText className="w-5 h-5 text-primary" />
                      <h4 className="text-sm font-medium text-white">Study Advice</h4>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {subject.advice}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
