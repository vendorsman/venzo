import { CommonModule } from '@angular/common';
import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

interface BlogArticle {
  title: string;
  category: string;
  description: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  content: string[];
  featured?: boolean;
}

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './blog.html',
  styleUrl: './blog.scss'
})
export class Blog implements AfterViewInit, OnDestroy {

  activeCategory = 'All';
  selectedArticle: BlogArticle | null = null;

  categories = [
    'All',
    'Technology',
    'Business',
    'Workplace',
    'Innovation',
    'Productivity'
  ];

  articles: BlogArticle[] = [
    {
      title: 'Building a workplace that moves forward',
      category: 'Workplace',
      description: 'Explore how connected teams, smarter processes and thoughtful technology create better workplaces.',
      author: 'Vendorsman Editorial',
      date: 'December 18, 2026',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000',
      featured: true,
      content: [
        'A workplace moves forward when people, processes and technology work together. Teams need clear communication, organised information and systems that help them focus on meaningful work.',
        'Connected workflows can reduce repetitive tasks and make everyday operations easier to manage. When teams have access to the information they need, they can collaborate with greater clarity and confidence.',
        'Building a better workplace is an ongoing process. It starts with understanding how people work and choosing practical improvements that make their day more productive.'
      ]
    },
    {
      title: 'Why digital transformation starts with people',
      category: 'Technology',
      description: 'Technology creates real value when it makes everyday work simpler for the people using it.',
      author: 'Vendorsman Team',
      date: 'December 12, 2026',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900',
      content: [
        'Digital transformation is not simply about introducing new software. It is about improving the way people communicate, make decisions and complete their work.',
        'The most useful technology solves a real problem. Before choosing a tool, businesses should understand the needs of their teams and identify the processes that create unnecessary effort.',
        'When people are included in the transformation process, technology becomes easier to adopt and more valuable in everyday operations.'
      ]
    },
    {
      title: 'Making business operations more connected',
      category: 'Business',
      description: 'A practical look at bringing scattered business operations into one organised workflow.',
      author: 'Vendorsman Editorial',
      date: 'December 08, 2026',
      readTime: '7 min read',
      image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900',
      content: [
        'Business operations often involve several teams, tools and processes. When information is scattered, even simple tasks can take longer than expected.',
        'A connected workflow gives teams a clearer view of the information they need. It can also make responsibilities easier to understand and reduce repeated manual work.',
        'Start by mapping the existing process, identifying bottlenecks and improving one workflow at a time. Small, well-planned changes can create a more organised operation.'
      ]
    },
    {
      title: 'The next chapter of employee experience',
      category: 'Workplace',
      description: 'Discover how modern employee management can support people throughout their work journey.',
      author: 'Vendorsman Team',
      date: 'November 29, 2026',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=900',
      content: [
        'Employee experience is shaped by the everyday moments that make up working life. Clear processes, accessible information and reliable support all contribute to a better experience.',
        'Modern employee management systems can bring important activities into a more organised space, helping teams manage information and routine responsibilities.',
        'The goal is not to add more processes. It is to make essential tasks simpler for employees and the people supporting them.'
      ]
    },
    {
      title: 'Small improvements, smarter productivity',
      category: 'Productivity',
      description: 'Simple operational improvements can make a meaningful difference to everyday productivity.',
      author: 'Vendorsman Editorial',
      date: 'November 21, 2026',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900',
      content: [
        'Productivity does not always come from major changes. Often, it improves through small adjustments to the way everyday work is organised.',
        'Clear task ownership, consistent information and fewer repetitive steps can help teams use their time more effectively.',
        'Reviewing processes regularly helps businesses find practical opportunities to improve. The best changes are the ones that solve real problems and are easy for teams to maintain.'
      ]
    },
    {
      title: 'Turning new ideas into practical innovation',
      category: 'Innovation',
      description: 'How businesses can move beyond ideas and create solutions that solve real problems.',
      author: 'Vendorsman Team',
      date: 'November 14, 2026',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=900',
      content: [
        'Innovation becomes valuable when an idea moves beyond discussion and addresses a genuine need. Businesses can make that transition by understanding the problem before choosing a solution.',
        'Testing an idea on a manageable scale gives teams an opportunity to learn, collect feedback and make improvements before expanding it.',
        'A practical approach to innovation combines curiosity with action. It allows businesses to explore new possibilities while staying focused on outcomes.'
      ]
    }
  ];

  get featuredArticle(): BlogArticle {
    return this.articles[0];
  }

  get filteredArticles(): BlogArticle[] {
    return this.articles
      .filter(article => !article.featured)
      .filter(article =>
        this.activeCategory === 'All' ||
        article.category === this.activeCategory
      );
  }

  selectCategory(category: string): void {
    this.activeCategory = category;
  }

  openArticle(article: BlogArticle): void {
    this.selectedArticle = article;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  backToArticles(): void {
    this.selectedArticle = null;

    setTimeout(() => {
      document.getElementById('latest-articles')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  }

  scrollToArticles(): void {
    document.getElementById('latest-articles')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    this.observeRevealElements();
  }

  private observeRevealElements(): void {
    if (typeof IntersectionObserver === 'undefined') {
      document.querySelectorAll('.reveal').forEach(element => {
        element.classList.add('is-visible');
      });
      return;
    }

    this.observer?.disconnect();

    this.observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach(element => {
      this.observer?.observe(element);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}