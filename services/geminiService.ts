import type { ErrorInfo } from '../types';

// This is a mocked service. In a real application, this would make a call
// to a backend that uses the Gemini API to analyze the GitHub repository code.

const MOCKED_ANALYSIS_RESPONSE: ErrorInfo[] = [
  {
    filePath: 'pom.xml',
    errorType: 'Suggestion',
    description: 'Consider adding `spring-boot-devtools` for a better development experience.',
    suggestion: 'Add the `spring-boot-devtools` dependency to your `pom.xml`. This will enable features like automatic application restart and live reload, significantly speeding up your development cycle. \n<dependency>\n    <groupId>org.springframework.boot</groupId>\n    <artifactId>spring-boot-devtools</artifactId>\n    <scope>runtime</scope>\n    <optional>true</optional>\n</dependency>',
  },
  {
    filePath: 'src/main/resources/application.properties',
    errorType: 'Suggestion',
    description: 'Explicitly configure server port and application name.',
    suggestion: 'It\'s good practice to define properties like the server port and application name in `application.properties`, even if you are using the defaults. This makes configuration more transparent.\n\n# Example:\nserver.port=8080\nspring.application.name=trial-website',
  },
  {
    filePath: 'src/main/java/com/example/trialwebsite/controller/ApiController.java',
    errorType: 'Suggestion',
    description: 'Project structure could be expanded for scalability.',
    suggestion: 'For larger applications, it is common to separate concerns into different layers. Consider creating `service` and `repository` packages to handle business logic and data access, respectively, even if they are simple at first. This promotes a clean and maintainable architecture.',
  },
  {
    filePath: 'src/test/java/com/example/trialwebsite/TrialWebsiteApplicationTests.java',
    errorType: 'Warning',
    description: 'The default test class is empty.',
    suggestion: 'Your project includes a test class, but it doesn\'t contain any tests. Writing tests is crucial for ensuring code quality. Consider adding a simple test for your `ApiController` to verify that the "/hello" endpoint returns the expected response.\n\nExample using MockMvc:\n@Autowired\nprivate MockMvc mockMvc;\n\n@Test\nvoid helloShouldReturnDefaultMessage() throws Exception {\n    this.mockMvc.perform(get("/hello"))\n        .andExpect(status().isOk())\n        .andExpect(content().string("Hello World"));\n}',
  },
];

const MOCKED_EMPTY_RESPONSE: ErrorInfo[] = [];


export const analyzeSpringBootProject = async (githubUrl: string): Promise<ErrorInfo[]> => {
  console.log(`Analyzing ${githubUrl}...`);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // This is a mock. We are not actually calling the Gemini API or fetching the repo.
  // We'll return a specific analysis for the user's provided URL.
  if (githubUrl.trim() === 'https://github.com/Sidhu2197/trial-website') {
      
    // In a real implementation, this function would call a backend service
    // which would clone the repository and use the Gemini API to perform the analysis,
    // returning the results in the expected JSON format.
    
    return MOCKED_ANALYSIS_RESPONSE;
  }
  
  // Basic URL validation
  if (!githubUrl || !githubUrl.startsWith('https://github.com/')) {
    throw new Error('Invalid GitHub repository URL.');
  }

  // For any other valid GitHub URL, return an empty array for this mock.
  return MOCKED_EMPTY_RESPONSE;
};
