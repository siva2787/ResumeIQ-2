import type { SkillResource } from '@/types';

const COURSE_MAP: Record<string, Omit<SkillResource, 'skill'>> = {
    'python': { course: 'Scientific Computing with Python', platform: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/scientific-computing-with-python/', cert: 'freeCodeCamp Certification' },
    'sql': { course: 'Relational Database Certification', platform: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/relational-database/', cert: 'freeCodeCamp Certification' },
    'javascript': { course: 'JavaScript Algorithms and Data Structures', platform: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/', cert: 'freeCodeCamp Certification' },
    'typescript': { course: 'TypeScript Full Course for Beginners', platform: 'YouTube', url: 'https://www.youtube.com/watch?v=30LWjhZzg50', cert: null },
    'java': { course: 'Java Programming and Software Engineering Fundamentals', platform: 'Coursera', url: 'https://www.coursera.org/specializations/java-programming', cert: 'Coursera Certificate' },
    'c++': { course: 'C++ For C Programmers', platform: 'Coursera', url: 'https://www.coursera.org/learn/c-plus-plus-a', cert: null },
    'go': { course: 'Programming with Google Go', platform: 'Coursera', url: 'https://www.coursera.org/specializations/google-golang', cert: 'Coursera Certificate' },
    'rust': { course: 'The Rust Programming Language', platform: 'other', url: 'https://doc.rust-lang.org/book/', cert: null },
    'r programming': { course: 'R Programming', platform: 'Coursera', url: 'https://www.coursera.org/learn/r-programming', cert: 'Coursera Certificate' },
    'react': { course: 'React - The Complete Guide', platform: 'Udemy', url: 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/', cert: 'Udemy Certificate' },
    'next.js': { course: 'Next.js 14 Full Course', platform: 'YouTube', url: 'https://www.youtube.com/watch?v=ZVnjOPwW4ZA', cert: null },
    'nodejs': { course: 'Node.js, Express, MongoDB Bootcamp', platform: 'Udemy', url: 'https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/', cert: 'Udemy Certificate' },
    'node.js': { course: 'Node.js, Express, MongoDB Bootcamp', platform: 'Udemy', url: 'https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/', cert: 'Udemy Certificate' },
    'django': { course: 'Python Django Full Course', platform: 'YouTube', url: 'https://www.youtube.com/watch?v=PtQiiknWUcI', cert: null },
    'flask': { course: 'Flask Web Development with Python', platform: 'Udemy', url: 'https://www.udemy.com/course/python-and-flask-bootcamp-create-websites-using-flask/', cert: null },
    'vue': { course: 'Vue - The Complete Guide', platform: 'Udemy', url: 'https://www.udemy.com/course/vuejs-2-the-complete-guide/', cert: 'Udemy Certificate' },
    'angular': { course: 'Angular - The Complete Guide', platform: 'Udemy', url: 'https://www.udemy.com/course/the-complete-guide-to-angular-2/', cert: 'Udemy Certificate' },
    'aws': { course: 'AWS Cloud Practitioner Essentials', platform: 'Coursera', url: 'https://www.coursera.org/learn/aws-cloud-practitioner-essentials', cert: 'AWS Cloud Practitioner' },
    'azure': { course: 'Microsoft Azure Fundamentals AZ-900', platform: 'Coursera', url: 'https://www.coursera.org/learn/microsoft-azure-fundamentals-az-900-exam-prep', cert: 'AZ-900' },
    'gcp': { course: 'Google Cloud Digital Leader', platform: 'Coursera', url: 'https://www.coursera.org/professional-certificates/google-cloud-digital-leader-training', cert: 'Google Cloud Certificate' },
    'docker': { course: 'Docker & Kubernetes: The Practical Guide', platform: 'Udemy', url: 'https://www.udemy.com/course/docker-kubernetes-the-practical-guide/', cert: 'Udemy Certificate' },
    'kubernetes': { course: 'Kubernetes for the Absolute Beginners', platform: 'Udemy', url: 'https://www.udemy.com/course/learn-kubernetes/', cert: null },
    'devops': { course: 'DevOps Beginners to Advanced', platform: 'Udemy', url: 'https://www.udemy.com/course/decodingdevops/', cert: 'Udemy Certificate' },
    'linux': { course: 'Linux Command Line Basics', platform: 'Coursera', url: 'https://www.coursera.org/learn/unix', cert: null },
    'terraform': { course: 'Terraform for Beginners', platform: 'YouTube', url: 'https://www.youtube.com/watch?v=SLB_c_ayRMo', cert: null },
    'machine learning': { course: 'Machine Learning Specialization', platform: 'Coursera', url: 'https://www.coursera.org/specializations/machine-learning-introduction', cert: 'Coursera Certificate' },
    'deep learning': { course: 'Deep Learning Specialization', platform: 'Coursera', url: 'https://www.coursera.org/specializations/deep-learning', cert: 'Coursera Certificate' },
    'computer vision': { course: 'Deep Learning & Computer Vision A-Z', platform: 'Udemy', url: 'https://www.udemy.com/course/computer-vision-a-z/', cert: 'Udemy Certificate' },
    'natural language processing': { course: 'NLP Specialization', platform: 'Coursera', url: 'https://www.coursera.org/specializations/natural-language-processing', cert: 'Coursera Certificate' },
    'nlp': { course: 'NLP Specialization', platform: 'Coursera', url: 'https://www.coursera.org/specializations/natural-language-processing', cert: 'Coursera Certificate' },
    'cybersecurity': { course: 'Google Cybersecurity Certificate', platform: 'Coursera', url: 'https://www.coursera.org/professional-certificates/google-cybersecurity', cert: 'Google Certificate' },
    'cyber security': { course: 'Google Cybersecurity Certificate', platform: 'Coursera', url: 'https://www.coursera.org/professional-certificates/google-cybersecurity', cert: 'Google Certificate' },
    'network security': { course: 'Network Security & Database Vulnerabilities', platform: 'Coursera', url: 'https://www.coursera.org/learn/network-security-database-vulnerabilities', cert: null },
    'machine learning engineering': { course: 'Machine Learning Engineering for Production (MLOps)', platform: 'Coursera', url: 'https://www.coursera.org/specializations/machine-learning-engineering-for-production-mlops', cert: 'Coursera Certificate' },
    'mlops': { course: 'Machine Learning Engineering for Production', platform: 'Coursera', url: 'https://www.coursera.org/specializations/machine-learning-engineering-for-production-mlops', cert: 'Coursera Certificate' },
    'data visualization': { course: 'Data Visualization with Python', platform: 'Coursera', url: 'https://www.coursera.org/learn/python-for-data-visualization', cert: null },
    'tensorflow': { course: 'TensorFlow Developer Certificate', platform: 'Coursera', url: 'https://www.coursera.org/professional-certificates/tensorflow-in-practice', cert: 'TensorFlow Developer' },
    'pytorch': { course: 'PyTorch for Deep Learning', platform: 'YouTube', url: 'https://www.youtube.com/watch?v=V_xro1bcAuA', cert: null },
    'pandas': { course: 'Data Analysis with Python', platform: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/data-analysis-with-python/', cert: 'freeCodeCamp Certification' },
    'numpy': { course: 'NumPy Full Course', platform: 'YouTube', url: 'https://www.youtube.com/watch?v=QUT1VHiLmmI', cert: null },
    'power bi': { course: 'Microsoft Power BI Desktop for Business Intelligence', platform: 'Udemy', url: 'https://www.udemy.com/course/microsoft-power-bi-up-running-with-power-bi-desktop/', cert: 'Udemy Certificate' },
    'tableau': { course: 'Tableau 2024 A-Z', platform: 'Udemy', url: 'https://www.udemy.com/course/tableu/', cert: 'Udemy Certificate' },
    'data analysis': { course: 'Google Data Analytics Certificate', platform: 'Coursera', url: 'https://www.coursera.org/professional-certificates/google-data-analytics', cert: 'Google Certificate' },
    'statistics': { course: 'Statistics with Python Specialization', platform: 'Coursera', url: 'https://www.coursera.org/specializations/statistics-with-python', cert: 'Coursera Certificate' },
    'mongodb': { course: 'MongoDB Associates Developer Path', platform: 'other', url: 'https://learn.mongodb.com/learning-paths/mongodb-associates-developer-path', cert: 'MongoDB Associate Developer' },
    'postgresql': { course: 'PostgreSQL Tutorial Full Course', platform: 'YouTube', url: 'https://www.youtube.com/watch?v=qw--VYLpxG4', cert: null },
    'mysql': { course: 'MySQL Tutorial for Beginners', platform: 'YouTube', url: 'https://www.youtube.com/watch?v=7S_tz1z_5bA', cert: null },
    'redis': { course: 'Redis Crash Course', platform: 'YouTube', url: 'https://www.youtube.com/watch?v=jgpVdJB2sKQ', cert: null },
    'git': { course: 'Git & GitHub Crash Course', platform: 'YouTube', url: 'https://www.youtube.com/watch?v=RGOj5yH7evk', cert: null },
    'figma': { course: 'Figma UI UX Design Essentials', platform: 'Udemy', url: 'https://www.udemy.com/course/figma-ux-ui-design-user-experience-tutorial-course/', cert: 'Udemy Certificate' },
    'excel': { course: 'Excel Skills for Business', platform: 'Coursera', url: 'https://www.coursera.org/specializations/excel', cert: 'Coursera Certificate' },
    'spring boot': { course: 'Spring Boot 3 & Spring Framework 6', platform: 'Udemy', url: 'https://www.udemy.com/course/spring-hibernate-tutorial/', cert: null },
    'graphql': { course: 'GraphQL Full Course', platform: 'YouTube', url: 'https://www.youtube.com/watch?v=ed8SzALpx1Q', cert: null },
    'flutter': { course: 'Flutter & Dart - The Complete Guide', platform: 'Udemy', url: 'https://www.udemy.com/course/learn-flutter-dart-to-build-ios-android-apps/', cert: 'Udemy Certificate' },
    'kotlin': { course: 'Kotlin for Java Developers', platform: 'Coursera', url: 'https://www.coursera.org/learn/kotlin-for-java-developers', cert: 'Coursera Certificate' },
    'swift': { course: 'iOS & Swift - The Complete iOS App Development Bootcamp', platform: 'Udemy', url: 'https://www.udemy.com/course/ios-13-app-development-bootcamp/', cert: 'Udemy Certificate' },
    'rest api': { course: 'REST APIs with Flask and Python', platform: 'Udemy', url: 'https://www.udemy.com/course/rest-api-flask-and-python/', cert: 'Udemy Certificate' },
    'rest': { course: 'REST APIs with Flask and Python', platform: 'Udemy', url: 'https://www.udemy.com/course/rest-api-flask-and-python/', cert: 'Udemy Certificate' },
    'api': { course: 'REST APIs with Flask and Python', platform: 'Udemy', url: 'https://www.udemy.com/course/rest-api-flask-and-python/', cert: 'Udemy Certificate' },
    'ci/cd': { course: 'GitHub Actions - The Complete Guide', platform: 'Udemy', url: 'https://www.udemy.com/course/github-actions-the-complete-guide/', cert: 'Udemy Certificate' },
    'cicd': { course: 'GitHub Actions - The Complete Guide', platform: 'Udemy', url: 'https://www.udemy.com/course/github-actions-the-complete-guide/', cert: 'Udemy Certificate' },
    'model deployment': { course: 'Deploying Machine Learning Models in Production', platform: 'Coursera', url: 'https://www.coursera.org/learn/deploying-machine-learning-models-in-production', cert: 'Coursera Certificate' },
    'a/b testing': { course: 'A/B Testing by Google', platform: 'Udacity', url: 'https://www.udacity.com/course/ab-testing--ud257', cert: null },
    'ab testing': { course: 'A/B Testing by Google', platform: 'Udacity', url: 'https://www.udacity.com/course/ab-testing--ud257', cert: null },
};

export function getCourseForSkill(skill: string): SkillResource {
    const key = skill.toLowerCase().trim();

    // Exact match first
    if (COURSE_MAP[key]) return { skill, ...COURSE_MAP[key] };

    // Only partial match if map key is 4+ chars (avoids 'r', 'go' etc matching everything)
    for (const [mapKey, resource] of Object.entries(COURSE_MAP)) {
        if (mapKey.length >= 4 && (key === mapKey || key.includes(mapKey) || mapKey.includes(key))) {
            return { skill, ...resource };
        }
    }

    // Safe fallback — search URL, never wrong course
    return {
        skill,
        course: `Search "${skill}" courses`,
        platform: 'Coursera',
        url: `https://www.coursera.org/search?query=${encodeURIComponent(skill)}`,
        cert: null,
    };
}

export function getCoursesForSkills(skills: string[]): SkillResource[] {
    return skills.map(getCourseForSkill);
}