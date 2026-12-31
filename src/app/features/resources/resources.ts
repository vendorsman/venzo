import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface ResourceSection {
  id: string;
  heading: string;
  paragraphs: string[];
  points?: string[];
}

interface ResourceItem {
  id: number;
  title: string;
  category: string;
  type: string;
  readTime: string;
  description: string;
  image: string;
  featured?: boolean;
  sections: ResourceSection[];
}

@Component({
  selector: 'app-resources',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './resources.html',
  styleUrl: './resources.scss'
})
export class Resources {

  categories: string[] = [
    'All',
    'Guides',
    'Research',
    'Templates',
    'Product knowledge',
    'Webinars',
    'Glossary'
  ];

  activeCategory = 'All';
  searchTerm = '';

  selectedResource: ResourceItem | null = null;
  activeSection = '';

  resources: ResourceItem[] = [

    {
      id: 1,
      title: 'A practical guide to digital transformation',
      category: 'Guides',
      type: 'Business guide',
      readTime: '8 min read',
      featured: true,
      description: 'Understand how to review existing processes, identify opportunities and introduce technology with a clear business purpose',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=85',
      sections: [
        {
          id: 'understanding',
          heading: 'Understanding digital transformation',
          paragraphs: [
            'Digital transformation is about improving how work gets done through the thoughtful use of technology. It involves people, processes and systems working together.',
            'It is not simply about replacing paper with software. The real value comes from making everyday activities easier to manage, understand and improve.'
          ]
        },
        {
          id: 'challenge',
          heading: 'Identify the challenges',
          paragraphs: [
            'Start by looking at the tasks that consume time, create confusion or depend heavily on manual coordination.',
            'Understanding these challenges helps identify where a digital solution can make a meaningful difference.'
          ],
          points: [
            'Repeated manual data entry',
            'Information spread across multiple systems',
            'Limited visibility into daily operations',
            'Slow communication between teams'
          ]
        },
        {
          id: 'planning',
          heading: 'Plan the right approach',
          paragraphs: [
            'A clear plan connects business needs with practical improvements. Prioritise the areas that have the greatest impact instead of trying to change everything at once.'
          ],
          points: [
            'Define the problem before selecting a tool',
            'Set clear and measurable objectives',
            'Involve the people who use the process',
            'Plan for training and adoption'
          ]
        },
        {
          id: 'implementation',
          heading: 'Make implementation practical',
          paragraphs: [
            'Introduce improvements in manageable stages. Test the new process, collect feedback and make adjustments before expanding it across the organisation.',
            'A solution should fit the way people work while helping them work more effectively.'
          ]
        },
        {
          id: 'measuring',
          heading: 'Measure what changes',
          paragraphs: [
            'Review the results against the objectives you defined. Look at time saved, process accuracy, user adoption and the visibility gained by the organisation.',
            'Use these observations to guide the next round of improvements.'
          ]
        }
      ]
    },

    {
      id: 2,
      title: 'Building more efficient business operations',
      category: 'Research',
      type: 'Business insight',
      readTime: '6 min read',
      description: 'Explore the role of connected processes, clear information and consistent workflows in everyday business operations',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85',
      sections: [
        {
          id: 'operations',
          heading: 'What makes operations efficient',
          paragraphs: [
            'Efficient operations allow people to complete their work with fewer unnecessary steps. Clear responsibilities, accessible information and consistent processes make a measurable difference to daily activities.'
          ]
        },
        {
          id: 'visibility',
          heading: 'Improve operational visibility',
          paragraphs: [
            'When information is spread across disconnected tools, teams spend more time searching for updates. Bringing important information together helps people understand what is happening and what needs attention.'
          ],
          points: [
            'Keep operational information organised',
            'Make responsibilities easy to understand',
            'Track important activities consistently'
          ]
        },
        {
          id: 'consistency',
          heading: 'Create consistent workflows',
          paragraphs: [
            'Document common processes and establish a shared way of completing recurring tasks. Consistency reduces avoidable errors and makes it easier for teams to collaborate.'
          ]
        },
        {
          id: 'improvement',
          heading: 'Keep improving',
          paragraphs: [
            'Review workflows regularly. Ask teams where delays occur, identify repeated issues and make small improvements that support long-term efficiency.'
          ]
        }
      ]
    },

    {
      id: 3,
      title: 'The business process review checklist',
      category: 'Templates',
      type: 'Practical checklist',
      readTime: '5 min read',
      description: 'A structured checklist to review existing workflows, identify gaps and plan improvements',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=85',
      sections: [
        {
          id: 'purpose',
          heading: 'Define the purpose',
          paragraphs: [
            'Before reviewing a process, understand what it is expected to achieve. A clear purpose helps you recognise which activities add value and which create unnecessary work.'
          ]
        },
        {
          id: 'review',
          heading: 'Review the current workflow',
          paragraphs: [
            'Follow the process from beginning to end. Identify the people involved, the information required and the tools used at each stage.'
          ],
          points: [
            'List each step in the workflow',
            'Identify delays and repeated activities',
            'Check where information is stored',
            'Note unclear responsibilities'
          ]
        },
        {
          id: 'gaps',
          heading: 'Identify improvement areas',
          paragraphs: [
            'Compare the current workflow with the intended outcome. Focus on issues that affect accuracy, communication, time or visibility.'
          ]
        },
        {
          id: 'action',
          heading: 'Create an action plan',
          paragraphs: [
            'Prioritise improvements based on their impact and effort. Assign responsibilities and decide how progress will be reviewed.'
          ]
        }
      ]
    },

    {
      id: 4,
      title: 'Understanding hostel management software',
      category: 'Product knowledge',
      type: 'Product overview',
      readTime: '7 min read',
      description: 'Learn how digital tools can organise resident information, room allocation, fees and attendance',
      image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1000&q=85',
      sections: [
        {
          id: 'overview',
          heading: 'What is hostel management software',
          paragraphs: [
            'Hostel management software helps organise the everyday activities involved in managing a residential facility. It brings important records and operational tasks into a structured digital workspace.'
          ]
        },
        {
          id: 'management',
          heading: 'Manage everyday activities',
          paragraphs: [
            'A central system can help administrators maintain records and coordinate recurring activities without relying on disconnected spreadsheets and paper documents.'
          ],
          points: [
            'Resident information and records',
            'Room allocation and occupancy',
            'Fee tracking and payment records',
            'Attendance and daily activities'
          ]
        },
        {
          id: 'visibility',
          heading: 'Get a clearer operational view',
          paragraphs: [
            'Organised records make it easier to check occupancy, review fee information and understand pending activities. This supports more informed day-to-day decisions.'
          ]
        },
        {
          id: 'selection',
          heading: 'What to consider when choosing a system',
          paragraphs: [
            'Look for a system that is easy to use, supports your operational requirements and keeps important information accessible to authorised users.'
          ]
        }
      ]
    },

    {
      id: 5,
      title: 'Creating a connected employee experience',
      category: 'Guides',
      type: 'Workforce guide',
      readTime: '6 min read',
      description: 'Understand how organised employee information and consistent workflows support workforce management',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=85',
      sections: [
        {
          id: 'people',
          heading: 'Put people at the centre',
          paragraphs: [
            'Workforce management is more effective when employee information and everyday activities are organised in a consistent way.'
          ]
        },
        {
          id: 'records',
          heading: 'Keep employee records organised',
          paragraphs: [
            'A structured employee record helps authorised teams access relevant information without searching through multiple files.'
          ],
          points: [
            'Employee profiles and contact information',
            'Attendance records',
            'Work-related information',
            'Organised employee documentation'
          ]
        },
        {
          id: 'workflow',
          heading: 'Make everyday workflows clearer',
          paragraphs: [
            'Consistent processes help employees and administrators understand responsibilities, follow updates and complete routine activities.'
          ]
        },
        {
          id: 'experience',
          heading: 'Build a better employee experience',
          paragraphs: [
            'Simple systems reduce unnecessary administrative effort and help teams focus on meaningful work.'
          ]
        }
      ]
    },

    {
      id: 6,
      title: 'Making business webinars more useful',
      category: 'Webinars',
      type: 'Learning session',
      readTime: '4 min read',
      description: 'A simple framework for planning focused learning sessions that turn business ideas into practical actions',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=85',
      sections: [
        {
          id: 'purpose',
          heading: 'Start with a clear purpose',
          paragraphs: [
            'A useful learning session addresses a specific question or challenge. Define what participants should understand by the end.'
          ]
        },
        {
          id: 'structure',
          heading: 'Keep the session structured',
          paragraphs: [
            'Introduce the subject, explain the key ideas and use practical examples to make the discussion easier to follow.'
          ]
        },
        {
          id: 'application',
          heading: 'Connect learning with action',
          paragraphs: [
            'Close with practical takeaways. Participants should be able to identify at least one idea they can apply in their work.'
          ]
        }
      ]
    },

    {
      id: 7,
      title: 'A simple guide to business automation',
      category: 'Glossary',
      type: 'Business glossary',
      readTime: '3 min read',
      description: 'Understand business automation, where it can help and what to consider before introducing it',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85',
      sections: [
        {
          id: 'definition',
          heading: 'What is business automation',
          paragraphs: [
            'Business automation uses technology to perform recurring tasks with less manual effort. It can support activities such as notifications, record updates and routine workflow steps.'
          ]
        },
        {
          id: 'examples',
          heading: 'Where automation can help',
          paragraphs: [
            'Automation is most useful when a task follows clear rules and happens regularly.'
          ],
          points: [
            'Sending routine notifications',
            'Updating records after an action',
            'Assigning tasks to the right people',
            'Generating recurring reports'
          ]
        },
        {
          id: 'considerations',
          heading: 'What to consider',
          paragraphs: [
            'Understand the process before automating it. Review exceptions, access permissions and the impact of errors so that automation supports a reliable workflow.'
          ]
        }
      ]
    }

  ];

  get filteredResources(): ResourceItem[] {
    const term = this.searchTerm.trim().toLowerCase();

    return this.resources.filter(resource => {
      const matchesCategory =
        this.activeCategory === 'All' ||
        resource.category === this.activeCategory;

      const matchesSearch =
        !term ||
        resource.title.toLowerCase().includes(term) ||
        resource.description.toLowerCase().includes(term) ||
        resource.category.toLowerCase().includes(term) ||
        resource.type.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }

  get featuredResource(): ResourceItem {
    return this.resources.find(resource => resource.featured) ?? this.resources[0];
  }

  showCategory(category: string): void {
    this.activeCategory = category;
    this.searchTerm = '';
    this.scrollToLibrary();
  }

  selectCategory(category: string): void {
    this.activeCategory = category;
  }
openResource(resource: ResourceItem): void {
  this.selectedResource = resource;
  this.activeSection = resource.sections[0]?.id ?? '';

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: 'instant'
  });
}

backToResources(): void {
  this.selectedResource = null;
  this.activeSection = '';

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

  scrollToLibrary(): void {
    setTimeout(() => {
      document.getElementById('resource-library')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 50);
  }

  scrollToSection(sectionId: string): void {
    this.activeSection = sectionId;

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (!this.selectedResource) {
      return;
    }

    const sections = this.selectedResource.sections;

    for (const section of sections) {
      const element = document.getElementById(section.id);

      if (element) {
        const position = element.getBoundingClientRect();

        if (position.top <= 180 && position.bottom > 180) {
          this.activeSection = section.id;
          break;
        }
      }
    }
  }

scrollToCollections(): void {
  const target = document.getElementById('resource-collections');

  if (!target) {
    console.error('Resource collections section not found');
    return;
  }

  let parent = target.parentElement;

  while (parent && parent !== document.body) {
    const style = window.getComputedStyle(parent);

    if (
      (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
      parent.scrollHeight > parent.clientHeight
    ) {
      const parentRect = parent.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();

      parent.scrollTo({
        top: parent.scrollTop + targetRect.top - parentRect.top - 20,
        behavior: 'smooth'
      });

      return;
    }

    parent = parent.parentElement;
  }

  const targetPosition =
    target.getBoundingClientRect().top + window.scrollY - 20;

  window.scrollTo({
    top: targetPosition,
    behavior: 'smooth'
  });
}

get activeSectionIndex(): number {
  if (!this.selectedResource) {
    return 0;
  }

  const index = this.selectedResource.sections.findIndex(
    section => section.id === this.activeSection
  );

  return index >= 0 ? index : 0;
}
}