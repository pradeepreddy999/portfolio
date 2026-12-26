import type { NavGroup } from '../nav'

export const webApiNav: Array<NavGroup> = [
  {
    title: 'Getting Started',
    items: [
      { id: 'start', label: 'Start here: what’s new in .NET 11' },
      { id: 'http', label: 'HTTP, REST & status codes' },
      { id: 'setup', label: 'Install the SDK & create your first API' },
      { id: 'anatomy', label: 'Project anatomy & minimal hosting' },
      { id: 'filebasedapps', label: 'File-based apps (now multi-file)' },
    ],
  },
  {
    title: 'Modern C# for API Developers',
    items: [
      { id: 'unions', label: 'Union types (C# 15)' },
      { id: 'closed', label: 'Closed hierarchies (C# 15)' },
      {
        id: 'collectionargs',
        label: 'Collection expression arguments (C# 15)',
      },
      { id: 'extmembers', label: 'Extension members & extension indexers' },
      { id: 'fieldkeyword', label: 'Field-backed properties' },
      {
        id: 'nullcondassign',
        label: 'Null-conditional assignment & labeled break',
      },
      { id: 'spans', label: 'Spans, partial members & operators' },
    ],
  },
  {
    title: 'Foundations',
    items: [
      { id: 'routing', label: 'Controllers, routing & action results' },
      { id: 'minimalapi', label: 'Minimal APIs, route groups & TypedResults' },
      { id: 'binding', label: 'Model binding' },
      { id: 'validation', label: 'Validation (now async)' },
      { id: 'di', label: 'Dependency injection, lifetimes & keyed services' },
      { id: 'config', label: 'Configuration & the options pattern' },
      { id: 'middleware', label: 'The middleware pipeline' },
      { id: 'async', label: 'async/await & cancellation' },
    ],
  },
  {
    title: 'Data Access',
    items: [
      { id: 'efcore', label: 'EF Core basics' },
      { id: 'efrelations', label: 'Relationships & migrations' },
      { id: 'efjson', label: 'JSON columns, named filters & LeftJoin' },
      { id: 'efqueries', label: 'EF Core 11: FullJoin, MaxBy & smarter SQL' },
      { id: 'concurrency', label: 'Transactions & optimistic concurrency' },
      { id: 'dapper', label: 'Dapper: the lightweight alternative' },
      { id: 'repository', label: 'Repository & unit of work pattern' },
    ],
  },
  {
    title: 'API Design & Contracts',
    items: [
      { id: 'dtos', label: 'DTOs & object mapping' },
      { id: 'pagination', label: 'Pagination, filtering & sorting' },
      { id: 'json', label: 'JSON serialization, unions & polymorphism' },
      { id: 'openapi', label: 'OpenAPI 3.2 & Scalar' },
      { id: 'versioning', label: 'API versioning' },
      {
        id: 'streaming',
        label: 'Streaming: SSE, JSON Lines & IAsyncEnumerable',
      },
      { id: 'files', label: 'File uploads & downloads' },
    ],
  },
  {
    title: 'Security',
    items: [
      { id: 'jwt', label: 'Authentication with JWT bearer tokens' },
      { id: 'authz', label: 'Authorization: roles, policies & claims' },
      { id: 'cors', label: 'CORS' },
      { id: 'secrets', label: 'Secrets, data protection & passkeys' },
    ],
  },
  {
    title: 'Production Readiness',
    items: [
      { id: 'logging', label: 'Structured logging' },
      { id: 'filters', label: 'Filters, exceptions & ProblemDetails' },
      { id: 'caching', label: 'Caching with HybridCache & output cache' },
      { id: 'compression', label: 'Compression (Zstandard) & HTTP/3' },
      { id: 'ratelimit', label: 'Rate limiting' },
      { id: 'health', label: 'Health checks' },
      { id: 'resilience', label: 'HttpClient & resilience' },
      { id: 'hostedservices', label: 'Background work & hosted services' },
    ],
  },
  {
    title: 'Runtime & Observability',
    items: [
      { id: 'nativeaot', label: 'Native AOT & trimming' },
      { id: 'runtimeasync', label: 'Runtime Async & .NET 11 performance' },
      { id: 'observability', label: 'Observability with OpenTelemetry' },
      { id: 'timeprovider', label: 'TimeProvider for testable time' },
    ],
  },
  {
    title: 'Architecture at Scale',
    items: [
      { id: 'mediatr', label: 'CQRS & the mediator pattern' },
      { id: 'cleanarch', label: 'Clean architecture & vertical slices' },
      { id: 'aspire', label: 'Aspire: orchestration & service defaults' },
      { id: 'signalr', label: 'Real-time updates with SignalR' },
      { id: 'grpc', label: 'gRPC vs. REST' },
    ],
  },
  {
    title: 'AI-Ready APIs',
    items: [
      { id: 'ai', label: 'Calling LLMs with Microsoft.Extensions.AI' },
      { id: 'mcp', label: 'Exposing your API to agents with MCP' },
    ],
  },
  {
    title: 'Testing',
    items: [
      { id: 'unittest', label: 'Unit testing with xUnit v3' },
      {
        id: 'integrationtest',
        label: 'Integration testing & Testcontainers',
      },
      { id: 'manualtest', label: 'Exploratory & manual testing tools' },
    ],
  },
  {
    title: 'Deploy & Upgrade',
    items: [
      { id: 'iis', label: 'Kestrel, IIS & reverse proxies' },
      { id: 'docker', label: 'Containers: Dockerfile & SDK publishing' },
      { id: 'upgrade', label: 'Upgrading from .NET 10 to .NET 11' },
      { id: 'checklist', label: 'Capstone: production checklist' },
    ],
  },
]
