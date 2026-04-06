/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Play, 
  BookOpen, 
  Zap, 
  Video, 
  MessageSquare, 
  Share2, 
  ExternalLink, 
  ChevronRight,
  Sparkles,
  Youtube,
  Globe,
  Lightbulb
} from "lucide-react";
import { useState, ReactNode } from "react";

interface Resource {
  title: string;
  description: string;
  link: string;
  type: "tool" | "course" | "channel" | "guide";
  icon: ReactNode;
}

interface PathStep {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  resources: Resource[];
}

const LEARNING_PATH: PathStep[] = [
  {
    id: 1,
    title: "ნაბიჯი 1: საფუძვლები და გაცნობა",
    subtitle: "რა არის AI ვიდეო და როგორ მუშაობს ის?",
    description: "სანამ ინსტრუმენტებს გამოიყენებთ, მნიშვნელოვანია გესმოდეთ ტექნოლოგიის შესაძლებლობები და შეზღუდვები.",
    resources: [
      {
        title: "Runway Academy",
        description: "უფასო ვიდეო გაკვეთილები AI ვიდეო გენერაციის საფუძვლებზე.",
        link: "https://academy.runwayml.com/",
        type: "course",
        icon: <BookOpen className="w-5 h-5" />
      },
      {
        title: "AI ვიდეოს შესავალი (YouTube)",
        description: "ქართულენოვანი მიმოხილვა AI ტექნოლოგიებზე (ზოგადი ცნობიერებისთვის).",
        link: "https://www.youtube.com/results?search_query=AI+video+generation+tutorial+for+beginners",
        type: "channel",
        icon: <Youtube className="w-5 h-5" />
      }
    ]
  },
  {
    id: 2,
    title: "ნაბიჯი 2: საუკეთესო უფასო ინსტრუმენტები",
    subtitle: "პლატფორმები, სადაც შეგიძლიათ დაიწყოთ შექმნა",
    description: "ეს ხელსაწყოები გთავაზობთ უფასო კრედიტებს ყოველდღიურად ან რეგისტრაციისას.",
    resources: [
      {
        title: "Luma Dream Machine",
        description: "ერთ-ერთი ყველაზე რეალისტური ვიდეო გენერატორი. უფასო კრედიტები ყოველთვიურად.",
        link: "https://lumalabs.ai/dream-machine",
        type: "tool",
        icon: <Zap className="w-5 h-5" />
      },
      {
        title: "Kling AI",
        description: "მაღალი ხარისხის ვიდეოები (10 წამამდე). ყოველდღიური უფასო კრედიტები.",
        link: "https://klingai.com/",
        type: "tool",
        icon: <Video className="w-5 h-5" />
      },
      {
        title: "Pika Labs",
        description: "ანიმაციისა და სტილიზაციისთვის საუკეთესო ინსტრუმენტი.",
        link: "https://pika.art/",
        type: "tool",
        icon: <Sparkles className="w-5 h-5" />
      }
    ]
  },
  {
    id: 3,
    title: "ნაბიჯი 3: პრომპტ ინჟინერია",
    subtitle: "როგორ ვესაუბროთ ხელოვნურ ინტელექტს?",
    description: "ვიდეოს ხარისხი პირდაპირ დამოკიდებულია იმაზე, თუ რამდენად ზუსტად აღწერთ თქვენს სურვილს.",
    resources: [
      {
        title: "Prompting Guide (Runway)",
        description: "დეტალური გზამკვლევი, თუ როგორ დაწეროთ ეფექტური პრომპტები ვიდეოსთვის.",
        link: "https://help.runwayml.com/hc/en-us/articles/1500003964461-Text-to-Video-Prompting-Tips",
        type: "guide",
        icon: <MessageSquare className="w-5 h-5" />
      },
      {
        title: "Prompt Engineering for Video",
        description: "ვიზუალური მაგალითები და სტრუქტურები პრომპტების შესაქმნელად.",
        link: "https://www.promptingguide.ai/techniques/video",
        type: "guide",
        icon: <Lightbulb className="w-5 h-5" />
      }
    ]
  },
  {
    id: 4,
    title: "ნაბიჯი 4: მარკეტინგი და პოპულარიზაცია",
    subtitle: "როგორ გამოვიყენოთ AI ვიდეო ბიზნესისთვის?",
    description: "ისწავლეთ, როგორ აქციოთ გენერირებული კადრები სარეკლამო რგოლებად.",
    resources: [
      {
        title: "AI for Content Marketing",
        description: "როგორ შევქმნათ სოციალური მედიის კონტენტი AI-ს დახმარებით.",
        link: "https://www.youtube.com/results?search_query=AI+video+for+business+marketing",
        type: "channel",
        icon: <Globe className="w-5 h-5" />
      },
      {
        title: "CapCut + AI Workflow",
        description: "უფასო ვიდეო ედიტორი, რომელიც იდეალურია AI კადრების დასამონტაჟებლად.",
        link: "https://www.capcut.com/",
        type: "tool",
        icon: <Play className="w-5 h-5" />
      }
    ]
  }
];

export default function App() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'AI ვიდეო გენერაციის გზამკვლევი',
          text: 'აღმოაჩინე საუკეთესო უფასო რესურსები AI ვიდეოების შესაქმნელად!',
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      {/* Hero Section */}
      <header className="relative overflow-hidden bg-white border-b border-slate-200 pt-16 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-50 text-indigo-700 mb-6 border border-indigo-100">
              <Sparkles className="w-4 h-4 mr-2" />
              უფასო სასწავლო გზამკვლევი
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
              AI ვიდეო გენერაცია <br />
              <span className="text-indigo-600">თქვენი პროდუქტისთვის</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              ისწავლეთ როგორ შექმნათ პროფესიონალური სარეკლამო ვიდეოები ტექნიკური ცოდნის გარეშე. საუკეთესო უფასო რესურსების კრებული ერთ სივრცეში.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#path" 
                className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-2xl font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center justify-center group"
              >
                დაიწყე სწავლა
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <button 
                onClick={handleShare}
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-semibold hover:bg-slate-50 transition-all flex items-center justify-center"
              >
                <Share2 className="mr-2 w-5 h-5" />
                გაუზიარე სხვებს
              </button>
            </div>
          </motion.div>
        </div>
        
        {/* Background Accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-3xl opacity-50" />
        </div>
      </header>

      {/* Learning Path Section */}
      <main id="path" className="max-w-4xl mx-auto py-20 px-6">
        <div className="space-y-16 relative">
          {/* Vertical Line for Desktop */}
          <div className="hidden md:block absolute left-8 top-4 bottom-4 w-0.5 bg-slate-200" />

          {LEARNING_PATH.map((step, index) => (
            <motion.section 
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-0 md:pl-20"
            >
              {/* Step Indicator */}
              <div className="hidden md:flex absolute left-0 top-0 w-16 h-16 bg-white border-2 border-indigo-600 rounded-2xl items-center justify-center text-2xl font-bold text-indigo-600 shadow-sm z-10">
                {step.id}
              </div>

              <div className="mb-8">
                <div className="md:hidden flex items-center gap-3 mb-4">
                  <span className="flex items-center justify-center w-10 h-10 bg-indigo-600 text-white rounded-xl font-bold">
                    {step.id}
                  </span>
                  <h2 className="text-xl font-bold text-slate-900">{step.title}</h2>
                </div>
                <h2 className="hidden md:block text-sm font-bold text-indigo-600 uppercase tracking-wider mb-2">
                  {step.title}
                </h2>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                  {step.subtitle}
                </h3>
                <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
                  {step.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {step.resources.map((resource, rIndex) => (
                  <motion.a
                    key={rIndex}
                    href={resource.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -4 }}
                    className="p-6 bg-white border border-slate-200 rounded-2xl hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-50 transition-all group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        {resource.icon}
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                      {resource.title}
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {resource.description}
                    </p>
                  </motion.a>
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      </main>

      {/* CTA Section */}
      <section className="bg-indigo-900 py-20 px-6 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">მზად ხართ პირველი ვიდეოსთვის?</h2>
          <p className="text-indigo-100 text-lg mb-10 opacity-80">
            AI ვიდეო გენერაცია ყოველდღიურად ვითარდება. დაიწყეთ დღესვე და იყავით პირველი თქვენს სფეროში, ვინც ამ ტექნოლოგიას გამოიყენებს.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://lumalabs.ai/dream-machine" 
              target="_blank"
              className="w-full sm:w-auto px-8 py-4 bg-white text-indigo-900 rounded-2xl font-bold hover:bg-indigo-50 transition-all"
            >
              Luma-ს გამოცდა
            </a>
            <a 
              href="https://klingai.com/" 
              target="_blank"
              className="w-full sm:w-auto px-8 py-4 bg-indigo-800 text-white border border-indigo-700 rounded-2xl font-bold hover:bg-indigo-700 transition-all"
            >
              Kling-ის გამოცდა
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-200 bg-white text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">V</div>
            <span className="font-bold text-xl tracking-tight">AI Video Guide</span>
          </div>
          <p className="text-slate-500 text-sm mb-8">
            შექმნილია სპეციალურად მათთვის, ვისაც სურს საკუთარი ბიზნესის წინსვლა თანამედროვე ტექნოლოგიებით.
          </p>
          <div className="flex items-center justify-center gap-6 text-slate-400">
            <a href="#" className="hover:text-indigo-600 transition-colors">მთავარი</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">რესურსები</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">კონტაქტი</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
