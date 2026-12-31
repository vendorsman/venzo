import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-home-faq',
  styleUrl: './home-faq.scss',
  templateUrl: './home-faq.html',
})
export class HomeFaq {
   activeCategory = 0;
  activeQuestion: number | null = 0;

  faqCategories = [

    {
      id: 0,
      title: 'General',
      description: 'Learn more about Vendorsman and our approach to technology.',
      questions: [
        {
          question: 'What is Vendorsman?',
          answer: 'Vendorsman is a technology-driven company focused on delivering innovative digital solutions, IT services, and business technology solutions that help organizations grow.'
        },
        {
          question: 'What services does Vendorsman offer?',
          answer: 'We offer software development, web development, enterprise solutions, IT consulting, automation, and digital transformation services.'
        },
        {
          question: 'Which industries do you serve?',
          answer: 'We serve businesses across industries such as healthcare, finance, education, retail, manufacturing, logistics, and technology.'
        },
        {
          question: 'Do you work with startups and enterprises?',
          answer: 'Yes. We collaborate with startups, small businesses, growing organizations, and established enterprises.'
        }
      ]
    },

    {
      id: 1,
      title: 'Services & Solutions',
      description: 'Explore our technology services and business solutions.',
      questions: [
        {
          question: 'Do you develop custom software?',
          answer: 'Yes. We develop customized software solutions based on your business requirements, operational needs, and long-term objectives.'
        },
        {
          question: 'Do you provide website and application development?',
          answer: 'Yes. We develop modern, responsive websites and applications with a focus on performance, usability, and scalability.'
        },
        {
          question: 'Do you provide IT consulting?',
          answer: 'Yes. Our IT consulting services help businesses identify suitable technologies, optimize existing systems, and plan their digital transformation.'
        },
        {
          question: 'Can you integrate existing business systems?',
          answer: 'Yes. We help integrate new solutions with existing business platforms and workflows to improve connectivity and efficiency.'
        }
      ]
    },

    {
      id: 2,
      title: 'Technology',
      description: 'Understand our approach to modern technology and innovation.',
      questions: [
        {
          question: 'What technologies do you work with?',
          answer: 'We work with modern development frameworks, cloud technologies, databases, enterprise platforms, and automation tools depending on project requirements.'
        },
        {
          question: 'Do you provide scalable solutions?',
          answer: 'Yes. We consider scalability and future business growth when designing and developing technology solutions.'
        },
        {
          question: 'Do you focus on data security?',
          answer: 'Security is an important consideration in our development approach. We take project-specific security requirements into account when designing solutions.'
        },
        {
          question: 'Do you support digital transformation?',
          answer: 'Yes. We help organizations modernize their operations through technology adoption, system improvements, and digital solutions.'
        }
      ]
    },

    {
      id: 3,
      title: 'Projects & Pricing',
      description: 'Find out how we manage projects, timelines, and engagement.',
      questions: [
        {
          question: 'How can I start a project with Vendorsman?',
          answer: 'You can contact us through our website. Share your project requirements, and our team will connect with you to discuss the next steps.'
        },
        {
          question: 'How long does a project take?',
          answer: 'Project timelines depend on the scope, complexity, and requirements. We establish an estimated timeline after evaluating the project.'
        },
        {
          question: 'How much do your services cost?',
          answer: 'Pricing depends on project scope, technical requirements, and complexity. Contact us to discuss your requirements and receive a customized estimate.'
        },
        {
          question: 'Do you work with international clients?',
          answer: 'Yes. We can collaborate with clients across different geographical locations through flexible communication and project delivery.'
        }
      ]
    },

    {
      id: 4,
      title: 'Support & Maintenance',
      description: 'Learn about ongoing support and assistance.',
      questions: [
        {
          question: 'Do you provide ongoing technical support?',
          answer: 'Yes. We can provide ongoing technical assistance based on the support requirements and agreed project scope.'
        },
        {
          question: 'Do you maintain existing applications?',
          answer: 'Yes. We can help maintain, improve, and update existing applications based on their technical requirements.'
        },
        {
          question: 'Can I request additional features after delivery?',
          answer: 'Yes. Additional features and enhancements can be discussed and planned according to your business requirements.'
        },
        {
          question: 'How can I contact your support team?',
          answer: 'You can reach our team through the contact page on our website to discuss your technical support requirements.'
        }
      ]
    }

  ];

  selectCategory(id: number): void {
    this.activeCategory = id;
    this.activeQuestion = 0;
  }

  toggleQuestion(index: number): void {
    this.activeQuestion =
      this.activeQuestion === index ? null : index;
  }

  getActiveCategory() {
    return this.faqCategories.find(
      category => category.id === this.activeCategory
    );
  }

}
