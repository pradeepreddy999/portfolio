import type { NavGroup } from '#/lib/tutorials/shared'
import {
  Callout,
  Code,
  Deepdive,
  Exercise,
  ModuleTitle,
  RefTable,
  Tags,
  Topic,
} from '#/lib/tutorials/shared'
import {
  highlightBash,
  highlightCsharp,
  highlightJson,
  highlightXml,
} from '#/lib/tutorials/highlight'

export const webApiNav: Array<NavGroup> = [
  {
    title: 'Getting Started',
    items: [
      { id: 'whatsnew11', label: 'Start here: what’s new in .NET 11' },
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
      { id: 'csharp14misc', label: 'Spans, partial members & operators' },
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
      { id: 'efcore10', label: 'JSON columns, named filters & LeftJoin' },
      { id: 'efcore11', label: 'EF Core 11: FullJoin, MaxBy & smarter SQL' },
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

const CS_TYPES = [
  'WebApplication',
  'WebApplicationBuilder',
  'WebApplicationFactory',
  'Console',
  'Task',
  'ValueTask',
  'CancellationToken',
  'CancellationTokenSource',
  'List',
  'HashSet',
  'StringComparer',
  'IEnumerable',
  'IAsyncEnumerable',
  'IQueryable',
  'IList',
  'IReadOnlyList',
  'ReadOnlySpan',
  'Span',
  'Dictionary',
  'Func',
  'Action',
  'Guid',
  'Exception',
  'InvalidOperationException',
  'ArgumentException',
  'ArgumentNullException',
  'OperationCanceledException',
  'DbUpdateConcurrencyException',
  'Stopwatch',
  'HttpContext',
  'HttpClient',
  'HttpRequestMessage',
  'HttpResponseMessage',
  'StatusCodes',
  'ControllerBase',
  'ApiController',
  'Route',
  'HttpGet',
  'HttpPost',
  'HttpPut',
  'HttpDelete',
  'FromQuery',
  'FromBody',
  'FromRoute',
  'FromHeader',
  'FromForm',
  'FromServices',
  'FromKeyedServices',
  'AsParameters',
  'ShortCircuit',
  'IActionResult',
  'ActionResult',
  'IResult',
  'Results',
  'TypedResults',
  'Ok',
  'NotFound',
  'Created',
  'Conflict',
  'NoContent',
  'ProblemDetails',
  'ValidationProblem',
  'SseItem',
  'IFormFile',
  'RouteGroupBuilder',
  'Book',
  'BookDto',
  'BookDetails',
  'Loan',
  'LoanDto',
  'Member',
  'Hold',
  'Author',
  'BorrowRequest',
  'BookSearch',
  'BookQuery',
  'PagedResult',
  'MemberSignupRequest',
  'LibraryDbContext',
  'BooksController',
  'BooksV2Controller',
  'LoansController',
  'DbContext',
  'DbSet',
  'DbContextOptions',
  'ModelBuilder',
  'SqlConnection',
  'ILoanService',
  'LoanService',
  'ILoanCounter',
  'LoanCounter',
  'IDueDateCalculator',
  'DueDateCalculator',
  'IServiceScopeFactory',
  'INotificationSender',
  'EmailSender',
  'SmsSender',
  'HoldsController',
  'LoanPolicyOptions',
  'IOptions',
  'IOptionsSnapshot',
  'IOptionsMonitor',
  'ILogger',
  'LoggerMessage',
  'LogLevel',
  'IExceptionHandler',
  'IExceptionFilter',
  'IActionFilter',
  'ActionExecutingContext',
  'ActionExecutedContext',
  'LogTimeFilter',
  'GlobalExceptionHandler',
  'NoCopiesLeftException',
  'LoanLimitReachedException',
  'IBookRepository',
  'BookRepository',
  'AbstractValidator',
  'IValidator',
  'MemberSignupValidator',
  'AsyncValidationAttribute',
  'IAsyncValidatableObject',
  'ValidationResult',
  'ValidationContext',
  'Required',
  'MaxLength',
  'EmailAddress',
  'Range',
  'UniqueEmail',
  'ApiVersion',
  'JwtBearerDefaults',
  'TokenValidationParameters',
  'SymmetricSecurityKey',
  'Encoding',
  'IAuthorizationHandler',
  'Authorize',
  'HybridCache',
  'HybridCacheEntryOptions',
  'IMemoryCache',
  'IDistributedCache',
  'BookCatalogService',
  'HealthCheckResult',
  'HttpRetryStrategyOptions',
  'HttpCircuitBreakerStrategyOptions',
  'IsbnLookupClient',
  'BackgroundService',
  'PeriodicTimer',
  'OverdueFinesJob',
  'IHostedService',
  'IRequest',
  'IRequestHandler',
  'IMediator',
  'GetBookQuery',
  'GetBookHandler',
  'BorrowBookCommand',
  'IMapper',
  'Hub',
  'LibraryHub',
  'Groups',
  'Program',
  'TimeProvider',
  'FakeTimeProvider',
  'DateTimeOffset',
  'DateTime',
  'DateOnly',
  'TimeSpan',
  'Mock',
  'Assert',
  'Fact',
  'Theory',
  'InlineData',
  'TestContext',
  'LibraryApiTests',
  'LoanServiceTests',
  'LoanRules',
  'IClassFixture',
  'IAsyncLifetime',
  'HttpStatusCode',
  'Borrowed',
  'NoCopiesLeft',
  'LoanLimitReached',
  'BorrowResult',
  'BookIdOrIsbn',
  'LoanStatus',
  'Active',
  'Overdue',
  'Returned',
  'JsonSerializer',
  'JsonPolymorphic',
  'JsonSerializable',
  'JsonSerializerContext',
  'JsonStringEnumConverter',
  'IChatClient',
  'ChatMessage',
  'ChatRole',
  'McpServerToolType',
  'McpServerTool',
  'Description',
  'ActivitySource',
  'Meter',
  'Counter',
  'MsSqlContainer',
  'MsSqlBuilder',
  'Timestamp',
  'IAsyncDisposable',
]

function Cs({ code }: { code: string }) {
  return <Code html={highlightCsharp(code, CS_TYPES)} />
}

function Json({ code }: { code: string }) {
  return <Code html={highlightJson(code)} />
}

function Xml({ code }: { code: string }) {
  return <Code html={highlightXml(code)} />
}

function Bash({ code }: { code: string }) {
  return <Code html={highlightBash(code)} />
}

export function WebApiContent() {
  return (
    <>
      <ModuleTitle>Getting Started</ModuleTitle>

      <Topic
        id="whatsnew11"
        no="01"
        title="Start Here: How to Use This Guide & What’s New in .NET 11"
      >
        <Tags level="Beginner" badges={['.NET 11']} />
        <p>
          This guide builds one realistic application — the{' '}
          <strong>Maple Street Library API</strong> — from an empty folder to a
          containerized, observable, tested service. Books come first; members,
          loans, holds and fines join only when a topic needs them. Every code
          sample targets <code>net11.0</code>, C# 15, and EF Core 11.
        </p>
        <h4>Pick your path</h4>
        <RefTable
          headers={['If you are…', 'Start with', 'Then']}
          rows={[
            [
              'New to back-end development',
              'HTTP, REST & status codes → Install the SDK',
              'Read Foundations and Data Access in order. Skip the “Advanced” topics on a first pass.',
            ],
            [
              'Comfortable with C#, new to ASP.NET Core',
              'Project anatomy → Foundations',
              'Then API Design, Security, and Testing.',
            ],
            [
              'A .NET 10 professional upgrading',
              'The table below, then Upgrading from .NET 10',
              'Jump straight to the topics tagged .NET 11 or C# 15.',
            ],
          ]}
        />
        <p>
          Each topic is tagged <strong>Beginner</strong>,{' '}
          <strong>Intermediate</strong>, or <strong>Advanced</strong>. Many also
          end with a <em>Try it</em> exercise. Answer it before you reveal the
          solution; that’s where most of the learning happens.
        </p>
        <h4>.NET 11 at a glance, for API developers</h4>
        <RefTable
          headers={['What shipped', 'Why you care', 'Topic']}
          rows={[
            [
              'C# 15 union types',
              'Model “one of these outcomes” without exceptions or marker interfaces; serialized as JSON by ASP.NET Core',
              'Union types',
            ],
            [
              'C# 15 closed hierarchies',
              'Exhaustive switch over your own type family, no default arm',
              'Closed hierarchies',
            ],
            [
              'Collection expression arguments',
              <>
                <code>[with(comparer), …]</code> — capacity and comparers inline
              </>,
              'Collection expression arguments',
            ],
            [
              'Async validation',
              'Validate against the database (e.g. “email already registered”) before your handler runs',
              'Validation',
            ],
            [
              'OpenAPI 3.2 by default',
              'Describes HTTP QUERY and Server-Sent Event payloads',
              'OpenAPI 3.2 & Scalar',
            ],
            [
              <>
                <code>[ShortCircuit]</code> attribute
              </>,
              'Skip the middleware pipeline for health and robots endpoints',
              'Minimal APIs / Health checks',
            ],
            [
              'Zstandard compression on by default',
              'Faster, smaller responses with one line of setup',
              'Compression & HTTP/3',
            ],
            [
              'Native OpenTelemetry HTTP attributes',
              <>
                Trace requests without the{' '}
                <code>OpenTelemetry.Instrumentation.AspNetCore</code> package
              </>,
              'Observability',
            ],
            [
              'EF Core 11',
              <>
                <code>FullJoin</code>, <code>MaxBy</code>, leaner SQL, keys and
                indexes on complex types, migrations tooling
              </>,
              'EF Core 11',
            ],
            [
              'SignalR authentication refresh',
              'Long-lived connections pick up a new token without reconnecting',
              'SignalR',
            ],
            [
              <>
                <code>dotnet new mcpserver</code> in the box
              </>,
              'Expose library tools to AI agents',
              'MCP',
            ],
            [
              'Runtime Async (preview)',
              'The runtime, not the compiler, drives async state machines',
              'Runtime Async',
            ],
          ]}
        />
        <Callout>
          <strong>Support:</strong> .NET 11 shipped on November 10, 2026 as a{' '}
          <strong>Standard Term Support</strong> (STS) release, supported for
          two years (to November 2028). .NET 10 is the current{' '}
          <strong>LTS</strong> and is also supported until November 2028. .NET 8
          and .NET 9 reached end of support on November 10, 2026. If you run
          either, upgrade now.
        </Callout>
      </Topic>

      <Topic id="http" no="02" title="HTTP, REST & Status Codes">
        <Tags level="Beginner" />
        <p>
          A Web API is a program that answers HTTP requests with data (usually
          JSON) instead of web pages. Before writing any C#, learn the small
          vocabulary every API shares. A <strong>request</strong> has a{' '}
          <em>method</em>, a <em>URL</em>, <em>headers</em>, and sometimes a{' '}
          <em>body</em>. A <strong>response</strong> has a <em>status code</em>,
          headers, and usually a body.
        </p>
        <Bash
          code={`# A request...
GET /api/books/3 HTTP/1.1
Host: library.example.com
Accept: application/json

# ...and its response
HTTP/1.1 200 OK
Content-Type: application/json

{ "id": 3, "title": "Moby-Dick", "publishedYear": 1851, "isAvailable": true }`}
        />
        <h4>REST: resources plus verbs</h4>
        <p>
          REST is a design style, not a library. Name your{' '}
          <strong>resources</strong> as nouns (<code>/books</code>,{' '}
          <code>/members/7/loans</code>), then use the HTTP method to say what
          should happen to them.
        </p>
        <RefTable
          headers={['Method', 'Library example', 'Safe?', 'Idempotent?']}
          rows={[
            ['GET', 'GET /api/books/3 — read one book', 'Yes', 'Yes'],
            ['POST', 'POST /api/loans — borrow a book', 'No', 'No'],
            ['PUT', 'PUT /api/books/3 — replace a book record', 'No', 'Yes'],
            [
              'PATCH',
              'PATCH /api/members/7 — change only the email',
              'No',
              'Not necessarily',
            ],
            ['DELETE', 'DELETE /api/holds/12 — cancel a hold', 'No', 'Yes'],
            [
              'QUERY',
              'QUERY /api/books/search — a complex search with a body',
              'Yes',
              'Yes',
            ],
          ]}
        />
        <p>
          <strong>Safe</strong> means the request doesn’t change anything.{' '}
          <strong>Idempotent</strong> means sending it twice has the same effect
          as sending it once, so clients and proxies can retry it safely.
          Borrowing a book is not idempotent: two POSTs would create two loans.
          That’s why the Production Readiness module retries GETs freely but
          treats POSTs with care.
        </p>
        <Callout variant="new">
          <strong>New HTTP method:</strong> <code>QUERY</code> is the newer
          standard method for “a GET that needs a request body”, like a search
          with dozens of filters. ASP.NET Core 11 recognizes it, and OpenAPI 3.2
          can document it. You’ll map one in the Minimal APIs topic.
        </Callout>
        <h4>Status codes you’ll actually use</h4>
        <RefTable
          headers={['Code', 'Meaning', 'Maple Street example']}
          rows={[
            ['200 OK', 'Success, here’s the data', 'The book you asked for'],
            [
              '201 Created',
              'A new resource exists; the Location header points to it',
              'A new loan was created',
            ],
            [
              '204 No Content',
              'Success, nothing to return',
              'Hold cancelled; or no staff pick this week',
            ],
            [
              '400 Bad Request',
              'The input is malformed or invalid',
              'loanDays was -3',
            ],
            [
              '401 Unauthorized',
              'We don’t know who you are',
              'Missing or expired token',
            ],
            [
              '403 Forbidden',
              'We know who you are; you can’t do this',
              'A member trying to delete a book',
            ],
            ['404 Not Found', 'No such resource', 'Book 9999'],
            [
              '409 Conflict',
              'Valid request, but it conflicts with current state',
              'The last copy was just borrowed by someone else',
            ],
            ['429 Too Many Requests', 'Slow down', 'Search spam'],
            [
              '500 Internal Server Error',
              'Our bug, not yours',
              'An unhandled exception',
            ],
          ]}
        />
        <Exercise
          id="ans-http"
          prompt={
            <>
              A member asks to renew a loan, but someone else has a hold on that
              book, so the library refuses. Which status code fits best: 400,
              403, or 409?
            </>
          }
        >
          <p>
            <strong>409 Conflict.</strong> The request is well-formed (not 400),
            and the member is allowed to renew in general (not 403). It
            conflicts with the <em>current state</em> of the resource: an active
            hold. Put the reason in a ProblemDetails body so the client can show
            it.
          </p>
        </Exercise>
      </Topic>

      <Topic id="setup" no="03" title="Install the SDK & Create Your First API">
        <Tags level="Beginner" badges={['.NET 11']} />
        <p>
          Install the <strong>.NET 11 SDK</strong> from <code>dot.net</code>, or
          with your OS package manager, then check it:
        </p>
        <Bash
          code={`dotnet --version        # 11.0.100 or later
dotnet --list-sdks      # every SDK installed side by side`}
        />
        <Callout>
          The <code>dotnet</code> command-line tool now starts as a{' '}
          <strong>Native AOT</strong> executable, so <code>--version</code>,{' '}
          <code>--help</code>, and tool launches such as <code>dotnet ef</code>{' '}
          skip roughly 600 ms of managed startup. A new <code>dotnetup</code>{' '}
          installer (public preview) manages SDKs per user if you juggle several
          versions.
        </Callout>
        <h4>Create the project</h4>
        <Bash
          code={`dotnet new webapi -n LibraryApi                    # minimal APIs (the default)
dotnet new webapi -n LibraryApi --use-controllers  # or controller-based
cd LibraryApi
dotnet watch                                       # run with hot reload`}
        />
        <p>
          Open the URL printed in the terminal and add{' '}
          <code>/openapi/v1.json</code> to see the generated API description.
          The template also includes <code>LibraryApi.http</code>, a file of
          requests you can send from VS Code or Visual Studio.
        </p>
        <h4>Pin the SDK for your team</h4>
        <Json
          code={`// global.json -- everyone (and CI) builds with the same SDK band
{
  "sdk": {
    "version": "11.0.100",
    "rollForward": "latestFeature"
  }
}`}
        />
        <Bash
          code={`# New in the .NET 11 SDK: pass environment variables straight to the app
dotnet run -e ASPNETCORE_ENVIRONMENT=Development -e LibraryApi__SeedData=true`}
        />
        <Exercise
          id="ans-setup"
          prompt={
            <>
              Create the project, run it, and use the generated{' '}
              <code>.http</code> file to call the sample endpoint. Then change
              the port in <code>Properties/launchSettings.json</code>. Which
              file does <code>dotnet run</code> read the URL from?
            </>
          }
        >
          <p>
            <code>Properties/launchSettings.json</code>, using the first profile
            unless you pass <code>--launch-profile</code>. It’s a development
            convenience only. In production, Kestrel listens on the URLs from
            configuration or environment variables (e.g.{' '}
            <code>ASPNETCORE_URLS</code> or <code>ASPNETCORE_HTTP_PORTS</code>).
            Launch settings are never deployed.
          </p>
        </Exercise>
      </Topic>

      <Topic
        id="anatomy"
        no="04"
        title="Project Anatomy & the Minimal Hosting Model"
      >
        <Tags level="Beginner" />
        <p>
          Every ASP.NET Core API starts from one file, <code>Program.cs</code>,
          and a project file that targets <code>net11.0</code>.
        </p>
        <Cs
          code={`var builder = WebApplication.CreateBuilder(args);

// PHASE 1 -- register services into the DI container
builder.Services.AddDbContext<LibraryDbContext>(opt =>
    opt.UseSqlServer(builder.Configuration.GetConnectionString("LibraryDb")));
builder.Services.AddOpenApi();     // native OpenAPI document generation
builder.Services.AddValidation();  // DataAnnotations validation for minimal APIs
builder.Services.AddProblemDetails();

var app = builder.Build();

// PHASE 2 -- configure the request pipeline (order matters!)
app.UseExceptionHandler();
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/api/books/{id:int}", async (int id, LibraryDbContext db, CancellationToken ct) =>
    await db.Books.FindAsync([id], ct) is { } book ? Results.Ok(book) : Results.NotFound());

app.Run();`}
        />
        <Xml
          code={`<!-- LibraryApi.csproj -->
<Project Sdk="Microsoft.NET.Sdk.Web">
  <PropertyGroup>
    <TargetFramework>net11.0</TargetFramework>  <!-- C# 15 is the default language version -->
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>
</Project>`}
        />
        <p>
          It always happens in two phases. First you <strong>register</strong>{' '}
          everything the app needs (<code>builder.Services</code>). Then, after{' '}
          <code>Build()</code>, you <strong>configure</strong> how a request
          flows through it (<code>app.Use…</code>, <code>app.Map…</code>). Every
          concept in this guide plugs into one of those two phases.
        </p>
        <RefTable
          headers={['File / folder', 'Purpose']}
          rows={[
            [<code>Program.cs</code>, 'Composition root: services + pipeline'],
            [
              <code>appsettings.json</code>,
              <>
                Configuration, overridden per environment by{' '}
                <code>appsettings.Development.json</code>
              </>,
            ],
            [
              <code>Properties/launchSettings.json</code>,
              'Local run profiles (ports, environment). Never deployed',
            ],
            [<code>LibraryApi.http</code>, 'Hand-written test requests'],
            [
              <>
                <code>bin/</code>, <code>obj/</code>
              </>,
              'Build output. Git-ignore them',
            ],
          ]}
        />
        <Deepdive>
          <code>app.Environment</code> comes from the{' '}
          <code>ASPNETCORE_ENVIRONMENT</code> variable: <code>Development</code>
          , <code>Staging</code>, or <code>Production</code> (the default when
          it’s unset). Keep developer-only conveniences such as the OpenAPI UI
          and detailed errors behind <code>IsDevelopment()</code>.
        </Deepdive>
      </Topic>

      <Topic
        id="filebasedapps"
        no="05"
        title="File-Based Apps (Now Multi-File)"
      >
        <Tags level="Beginner" badges={['.NET 11']} />
        <p>
          You can run a single <code>.cs</code> file directly, with no project
          file. It’s ideal for prototypes, scripts, and tiny internal tools.
        </p>
        <Cs
          code={`// PingApi.cs
#:sdk Microsoft.NET.Sdk.Web
#:package Microsoft.AspNetCore.OpenApi@11.*
#:property Company="Maple Street Library"
#:include models/book.cs          // NEW in .NET 11: pull in more source files

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddOpenApi();

var app = builder.Build();
app.MapOpenApi();
app.MapGet("/ping", () => Results.Ok(new { status = "healthy", time = DateTime.UtcNow }));
app.MapGet("/sample", () => new Book { Title = "Frankenstein", PublishedYear = 1818 });
app.Run();`}
        />
        <Bash
          code={`dotnet run PingApi.cs          # or simply: dotnet PingApi.cs
dotnet format PingApi.cs       # .NET 11: format a file-based app
dotnet user-jwts create --file PingApi.cs   # .NET 11: dev JWTs for file-based apps
dotnet project convert PingApi.cs           # outgrew one file? make it a real project`}
        />
        <p>
          The <code>#:</code> directives tell the SDK what it needs:{' '}
          <code>#:sdk</code>, <code>#:package</code>, <code>#:property</code>,{' '}
          <code>#:project</code>, and, new in .NET 11, <code>#:include</code>.
          With <code>#:include</code>, a “single-file” app can split helpers and
          models into other files, or reference a prebuilt <code>.dll</code>.
          Repeated runs of an unchanged file also reuse their previous build
          output, so the second run starts almost instantly.
        </p>
      </Topic>

      <ModuleTitle>Modern C# for API Developers</ModuleTitle>

      <Topic id="unions" no="06" title="Union Types (C# 15)">
        <Tags level="Intermediate" badges={['C# 15', '.NET 11']} />
        <p>
          A <strong>union</strong> is a value that is exactly one of a fixed set
          of <em>case types</em>. It’s the biggest C# change in years, and it
          fits a very common API problem: an operation that can end in several{' '}
          <em>expected</em> ways. Borrowing a book can succeed, find no copies
          left, or hit the member’s loan limit. None of those is exceptional.
        </p>
        <Cs
          code={`public record Borrowed(Loan Loan);
public record NoCopiesLeft(int BookId, DateTimeOffset? NextDueBack);
public record LoanLimitReached(int ActiveLoans, int Max);

// the whole declaration -- the compiler generates conversions and exhaustiveness checks
public union BorrowResult(Borrowed, NoCopiesLeft, LoanLimitReached);

public async Task<BorrowResult> BorrowAsync(int bookId, int memberId, CancellationToken ct)
{
    var book = await db.Books.FindAsync([bookId], ct);
    if (book!.CopiesAvailable == 0)
        return new NoCopiesLeft(bookId, await NextDueBackAsync(bookId, ct)); // implicit conversion

    var active = await db.Loans.CountAsync(l => l.MemberId == memberId && l.ReturnedOn == null, ct);
    if (active >= policy.MaxActiveLoans)
        return new LoanLimitReached(active, policy.MaxActiveLoans);

    var loan = CreateLoan(book, memberId);
    return new Borrowed(loan);
}`}
        />
        <p>The caller has to handle every case, and the compiler checks it:</p>
        <Cs
          code={`static Results<Created<LoanDto>, Conflict<ProblemDetails>> ToHttp(BorrowResult result) =>
    result switch
    {
        Borrowed b         => TypedResults.Created($"/api/loans/{b.Loan.Id}", b.Loan.ToDto()),
        NoCopiesLeft n     => TypedResults.Conflict(new ProblemDetails { Title = "No copies left", Detail = $"Next copy due back {n.NextDueBack:d}" }),
        LoanLimitReached l => TypedResults.Conflict(new ProblemDetails { Title = $"Loan limit of {l.Max} reached" }),
        // no default arm needed -- add a 4th case to the union and this line stops compiling
    };`}
        />
        <RefTable
          headers={['Approach', 'Downside unions remove']}
          rows={[
            [
              'Throw exceptions for expected outcomes',
              'Exceptions are slow, invisible in signatures, and easy to forget to catch',
            ],
            [
              'Return a base class or marker interface',
              'Anyone can add an implementation, so a switch always needs a default arm',
            ],
            [
              <>
                Return a hand-written <code>{'Result<T>'}</code> /{' '}
                <code>OneOf</code>
              </>,
              'Third-party types, no language-level exhaustiveness',
            ],
          ]}
        />
        <p>
          Unions also work for simple “either/or” inputs, such as a lookup by
          numeric id <em>or</em> ISBN:
        </p>
        <Cs
          code={`public union BookIdOrIsbn(int, string);

BookIdOrIsbn key = "978-0142437247";   // implicit conversion from string
var query = key switch
{
    int id      => db.Books.Where(b => b.Id == id),
    string isbn => db.Books.Where(b => b.Isbn == isbn),
};`}
        />
        <Callout variant="new">
          <strong>Unions across the stack in .NET 11:</strong>{' '}
          <code>System.Text.Json</code> serializes them, minimal APIs and MVC
          accept and return them in JSON <em>bodies</em>, OpenAPI describes them
          with <code>anyOf</code>, and SignalR supports them over the JSON hub
          protocol. Route, query, header, and form binding don’t support unions
          yet. MessagePack and Newtonsoft.Json don’t support them at all.
        </Callout>
        <Exercise
          id="ans-unions"
          prompt={
            <>
              Returning a book can (a) succeed, (b) succeed with a late fine, or
              (c) fail because the loan was already returned. Declare a{' '}
              <code>ReturnResult</code> union and the three case records.
            </>
          }
        >
          <Cs
            code={`public record ReturnedOnTime(int LoanId);
public record ReturnedLate(int LoanId, int DaysLate, decimal Fine);
public record AlreadyReturned(int LoanId, DateTimeOffset ReturnedOn);

public union ReturnResult(ReturnedOnTime, ReturnedLate, AlreadyReturned);`}
          />
        </Exercise>
      </Topic>

      <Topic id="closed" no="07" title="Closed Hierarchies (C# 15)">
        <Tags level="Intermediate" badges={['C# 15', '.NET 11']} />
        <p>
          Unions combine types that already exist. When you <em>own</em> a
          family of related types that share a base, mark the base{' '}
          <code>closed</code> instead. Only code in the same assembly can derive
          from it, so the compiler knows every direct subtype.
        </p>
        <Cs
          code={`public closed record LoanStatus;              // implicitly abstract
public record Active(DateTimeOffset DueOn) : LoanStatus;
public record Overdue(int DaysLate) : LoanStatus;
public record Returned(DateTimeOffset On) : LoanStatus;

string Describe(LoanStatus status) => status switch
{
    Active a   => $"Due {a.DueOn:d}",
    Overdue o  => $"{o.DaysLate} days late",
    Returned r => $"Returned {r.On:d}",
    // no warning, no default arm: every direct subtype is handled
};`}
        />
        <ul>
          <li>
            <code>closed</code> is a contextual keyword. A closed class can’t
            also be <code>sealed</code>, <code>static</code>, or explicitly{' '}
            <code>abstract</code>.
          </li>
          <li>
            It isn’t transitive. A non-closed subtype can still be derived from
            in other assemblies, so mark intermediate levels <code>closed</code>{' '}
            too if you want exhaustiveness all the way down.
          </li>
          <li>
            <code>System.Text.Json</code> can infer polymorphism from a closed
            hierarchy, with no <code>[JsonDerivedType]</code> list to maintain.
            See the JSON topic.
          </li>
        </ul>
        <RefTable
          headers={['Use a union when…', 'Use a closed hierarchy when…']}
          rows={[
            [
              <>
                The cases are unrelated or pre-existing types (<code>int</code>{' '}
                or <code>string</code>; three unrelated records)
              </>,
              'The cases are one concept with shared members, defined together',
            ],
          ]}
        />
      </Topic>

      <Topic
        id="collectionargs"
        no="08"
        title="Collection Expression Arguments (C# 15)"
      >
        <Tags level="Beginner" badges={['C# 15']} />
        <p>
          Collection expressions (<code>[a, b, c]</code>) used to have one gap:
          you couldn’t pass constructor arguments such as a capacity or a
          comparer. A leading <code>with(...)</code> element fixes that.
        </p>
        <Cs
          code={`// genre tags typed by humans: "Horror", "horror", "HORROR" should be one tag
HashSet<string> genres = [with(StringComparer.OrdinalIgnoreCase), "Horror", "horror", "Gothic"];
Console.WriteLine(genres.Count); // 2

// pre-size a page buffer, then spread the query results into it
List<BookDto> page = [with(capacity: pageSize), .. await query.ToListAsync(ct)];`}
        />
        <p>
          It’s small, but it removes the last reason to fall back to{' '}
          <code>new List&lt;T&gt;(capacity)</code> followed by{' '}
          <code>AddRange</code>. Collection builder methods can also take extra
          parameters before their <code>ReadOnlySpan&lt;T&gt;</code>, and you
          pass those through <code>with(...)</code> the same way.
        </p>
      </Topic>

      <Topic
        id="extmembers"
        no="09"
        title="Extension Members & Extension Indexers"
      >
        <Tags level="Intermediate" badges={['C# 14', 'C# 15']} />
        <p>
          For years, extension methods could only add <em>methods</em> to a type
          you don’t own. C# 14 extension blocks added properties, static
          members, and operators. C# 15 adds <strong>indexers</strong>.
        </p>
        <Cs
          code={`public static class BookExtensions
{
    // extension block: "book" is the receiver, like an implicit \`this\`
    extension(Book book)
    {
        // an extension PROPERTY -- reads like a real property, not a verb
        public bool IsAvailable => book.CopiesAvailable > 0;
        public decimal ReplacementCost => book.ReplacementCostCents / 100m;
    }

    // a type-only receiver = static extension members
    extension(Book)
    {
        public static Book PrideAndPrejudice => new() { Title = "Pride and Prejudice", PublishedYear = 1813 };
    }

    // C# 15: an extension INDEXER -- look a book up on a shelf by ISBN
    extension(IReadOnlyList<Book> shelf)
    {
        public Book? this[string isbn] => shelf.FirstOrDefault(b => b.Isbn == isbn);
    }
}

// Usage -- all of these read as if they were real members:
if (myBook.IsAvailable) Console.WriteLine(myBook.ReplacementCost);
var classic = Book.PrideAndPrejudice;
var dracula = shelf["978-0141439846"];`}
        />
        <p>
          The older <code>this</code>-parameter syntax still compiles and works
          the same way. Reach for an extension block when what you’re adding
          conceptually <em>is</em> a property, an indexer, or a static factory,
          not an action. Indexers are instance members, so an extension block
          with an indexer needs a named receiver (<code>shelf</code> above).
        </p>
        <Callout>
          In a Web API, this shines for adding computed members to types from a
          library you don’t own, such as <code>IsExpired</code> on a token
          response, without wrapping every DTO in a new class.
        </Callout>
      </Topic>

      <Topic id="fieldkeyword" no="10" title="Field-Backed Properties">
        <Tags level="Beginner" badges={['C# 14']} />
        <p>
          This sits between an auto-property and a fully manual one. You add
          validation or clamping logic without declaring a backing field
          yourself.
        </p>
        <Cs
          code={`public class Book
{
    public string Title
    {
        get;
        set => field = value?.Trim() ?? throw new ArgumentNullException(nameof(value));
    }

    public int CopiesTotal { get; set; }

    // clamp copies available into range without a manually-declared _copiesAvailable field
    public int CopiesAvailable
    {
        get;
        set => field = Math.Clamp(value, 0, CopiesTotal);
    }
}`}
        />
        <p>
          The <code>field</code> contextual keyword refers to the
          compiler-generated backing field inside the accessor, so entities and
          DTOs can enforce simple invariants without the ceremony.
        </p>
        <Callout variant="warn">
          If an existing class already has a member literally named{' '}
          <code>field</code>, use <code>@field</code> or <code>this.field</code>{' '}
          inside accessors to refer to <em>your</em> member.
        </Callout>
      </Topic>

      <Topic
        id="nullcondassign"
        no="11"
        title="Null-Conditional Assignment & Labeled break/continue"
      >
        <Tags level="Beginner" badges={['C# 14', 'C# 15']} />
        <h4>Null-conditional assignment (C# 14)</h4>
        <p>
          <code>?.</code> can now appear on the <em>left</em> side of an
          assignment.
        </p>
        <Cs
          code={`// before: four lines
if (loan.Member != null)
{
    loan.Member.LastBorrowedOn = DateTime.UtcNow;
}

// after: one line -- if loan.Member is null, the assignment (and its right-hand side) is skipped
loan.Member?.LastBorrowedOn = DateTime.UtcNow;`}
        />
        <h4>Labeled break and continue (C# 15)</h4>
        <p>
          Nested loops used to need a Boolean flag or a <code>goto</code> to
          exit an <em>outer</em> loop. Now you can put a label on the loop and
          name it:
        </p>
        <Cs
          code={`Book? found = null;

shelves: foreach (var shelf in branch.Shelves)
{
    foreach (var book in shelf.Books)
    {
        if (shelf.IsUnderRepair) continue shelves; // skip the rest of this shelf
        if (book.Isbn == wantedIsbn)
        {
            found = book;
            break shelves;                         // stop searching every shelf
        }
    }
}`}
        />
        <p>
          Without a label, <code>break</code> and <code>continue</code> behave
          as before. The IDE0410 analyzer flags flag-variable and{' '}
          <code>goto</code> patterns you can now replace.
        </p>
      </Topic>

      <Topic
        id="csharp14misc"
        no="12"
        title="Spans, Partial Members & Compound Operators"
      >
        <Tags level="Advanced" badges={['C# 13', 'C# 14']} />
        <p>
          These are smaller refinements, mostly for library and source-generator
          authors. You’ll still see them in generated code and in
          performance-sensitive paths.
        </p>
        <Cs
          code={`// params works with any collection type (C# 13), not just arrays
void LogTitles(params IEnumerable<string> titles) => Console.WriteLine(string.Join(", ", titles));
LogTitles("Dracula", "Frankenstein");

// Span<T> converts implicitly in more places (C# 14) -- no extra copy on hot paths
void ProcessBookIds(ReadOnlySpan<int> ids) { /* ... */ }
int[] ids = [1, 2, 3];
ProcessBookIds(ids);

// Partial constructors and events (C# 14) -- a generator emits the body,
// your hand-written half declares the signature.
public partial class Loan
{
    public partial Loan(int bookId, int memberId);
}

// User-defined compound assignment (C# 14) -- update in place instead of allocating
public struct Money
{
    public decimal Amount;
    public void operator +=(Money other) => Amount += other.Amount;
}`}
        />
        <p>
          You won’t reach for <code>{'Span<T>'}</code> in everyday controller
          code. It’s what the runtime, the JSON serializer, and EF Core lean on
          for the throughput gains you get just by upgrading.
        </p>
      </Topic>

      <ModuleTitle>Foundations</ModuleTitle>

      <Topic id="routing" no="13" title="Controllers, Routing & Action Results">
        <Tags level="Beginner" />
        <p>
          A controller groups related endpoints. Routing decides which method
          handles which URL.
        </p>
        <Cs
          code={`[ApiController]
[Route("api/[controller]")]
public class BooksController(LibraryDbContext db) : ControllerBase
{
    // GET /api/books/3
    [HttpGet("{id:int}")]
    public async Task<ActionResult<BookDto>> GetById(int id, CancellationToken ct)
    {
        if (id <= 0) return BadRequest("Book ID must be positive. Even chapter one starts at 1.");
        var book = await db.Books.FindAsync([id], ct);
        return book is null ? NotFound() : book.ToDto();   // implicit 200 OK
    }

    // GET /api/books?genre=Horror&available=true&page=1
    [HttpGet]
    public IActionResult Search([FromQuery] string? genre, [FromQuery] bool? available, [FromQuery] int page = 1)
        => Ok(new { genre, available, page });

    // POST /api/books  -> 201 Created + Location: /api/books/7
    [HttpPost]
    public async Task<ActionResult<BookDto>> Create(Book book, CancellationToken ct)
    {
        db.Books.Add(book);
        await db.SaveChangesAsync(ct);
        return CreatedAtAction(nameof(GetById), new { id = book.Id }, book.ToDto());
    }
}`}
        />
        <ul>
          <li>
            <code>[ApiController]</code> turns on automatic 400 responses for
            invalid models, binding-source inference, and ProblemDetails error
            bodies.
          </li>
          <li>
            <code>[Route("api/[controller]")]</code> uses the{' '}
            <code>[controller]</code> token, so <code>BooksController</code>{' '}
            maps to <code>/api/books</code>.
          </li>
          <li>
            Route constraints like <code>{'{id:int}'}</code> reject non-numeric
            IDs before your code runs. Others include <code>guid</code>,{' '}
            <code>min(1)</code>, <code>length(13)</code>, and{' '}
            <code>regex(...)</code>.
          </li>
          <li>
            <code>{'ActionResult<T>'}</code> lets you return either a{' '}
            <code>T</code> (200) or any status result, and still tells OpenAPI
            the success type.
          </li>
        </ul>
        <Callout>
          A <code>/api/books/staff-pick</code> endpoint that returns{' '}
          <code>200 OK</code> with this week’s pick, and{' '}
          <code>204 No Content</code> when the librarians haven’t chosen one
          yet, shows that an endpoint can legitimately return nothing.
        </Callout>
        <Callout variant="new">
          <strong>.NET 11 for controllers:</strong> <code>[ShortCircuit]</code>{' '}
          now works on controllers and actions. Several{' '}
          <code>[ProducesResponseType]</code> attributes for the same status
          code are all kept in OpenAPI, and{' '}
          <code>IAuthorizationRequirementData</code> attributes are enforced on
          MVC actions, as they already were on minimal APIs.
        </Callout>
      </Topic>

      <Topic
        id="minimalapi"
        no="14"
        title="Minimal APIs, Route Groups & TypedResults"
      >
        <Tags level="Beginner" badges={['.NET 11']} />
        <p>
          Minimal APIs map a URL straight to a function, with no controller
          class. They’re the default in <code>dotnet new webapi</code>, start
          fastest, and are the only style that fully supports Native AOT. Use{' '}
          <strong>route groups</strong> to keep them organized.
        </p>
        <Cs
          code={`var books = app.MapGroup("/api/books").WithTags("Books");

books.MapGet("/{id:int}", GetBook).WithName("GetBook");
books.MapPost("/", CreateBook).RequireAuthorization("ManageBooks");

// QUERY: a safe, idempotent search whose criteria travel in the body
books.MapMethods("/search", ["QUERY"], (BookSearch search, LibraryDbContext db, CancellationToken ct) =>
    db.Books.ApplySearch(search).Select(b => b.ToDto()).ToListAsync(ct));

static async Task<Results<Ok<BookDto>, NotFound>> GetBook(int id, LibraryDbContext db, CancellationToken ct) =>
    await db.Books.FindAsync([id], ct) is { } book
        ? TypedResults.Ok(book.ToDto())
        : TypedResults.NotFound();

static async Task<Created<BookDto>> CreateBook(Book book, LibraryDbContext db, CancellationToken ct)
{
    db.Books.Add(book);
    await db.SaveChangesAsync(ct);
    return TypedResults.Created($"/api/books/{book.Id}", book.ToDto());
}`}
        />
        <p>
          Prefer <code>TypedResults</code> over <code>Results</code>. A return
          type like <code>{'Results<Ok<BookDto>, NotFound>'}</code> tells the
          compiler, the OpenAPI generator, and your unit tests exactly which
          responses are possible.
        </p>
        <h4>Endpoint filters</h4>
        <p>
          Filters are minimal-API middleware that runs around one endpoint or a
          whole group, and they can see the bound arguments:
        </p>
        <Cs
          code={`books.MapPost("/", CreateBook)
    .AddEndpointFilter(async (context, next) =>
    {
        var book = context.GetArgument<Book>(0);
        if (book.PublishedYear > DateTime.UtcNow.Year)
            return TypedResults.ValidationProblem(new Dictionary<string, string[]>
            {
                ["publishedYear"] = ["A book can't be published in the future."]
            });

        return await next(context);
    });`}
        />
        <Callout variant="new">
          <strong>.NET 11 behavior change:</strong> if an endpoint has filters,
          they now run <em>even when parameter binding fails</em>. A filter can
          check <code>context.HttpContext.Response.StatusCode == 400</code> and
          replace the body with its own error format. In Development, set{' '}
          <code>RouteHandlerOptions.ThrowOnBadRequest = false</code> to see this
          behavior. It’s already the default elsewhere.
        </Callout>
        <h4>Skip the pipeline entirely</h4>
        <Cs
          code={`// .NET 11: attribute form of .ShortCircuit() -- runs right after routing,
// skipping authentication, CORS, rate limiting, etc.
app.MapGet("/robots.txt", [ShortCircuit] () => "User-agent: *");`}
        />
        <RefTable
          headers={['Choose controllers when…', 'Choose minimal APIs when…']}
          rows={[
            [
              'You have a large, convention-heavy surface, rely on MVC filters or model-binding conventions, or the team already knows MVC well',
              'You’re starting fresh, building a microservice, or want Native AOT and the lowest overhead. Route groups and filters cover most of what controllers offered',
            ],
          ]}
        />
        <Exercise
          id="ans-minimalapi"
          prompt={
            <>
              Add a <code>/api/members</code> group protected by{' '}
              <code>RequireAuthorization()</code>, with a{' '}
              <code>GET /{'{id}'}/loans</code> endpoint that returns{' '}
              <code>{'Ok<List<LoanDto>>'}</code> or <code>NotFound</code>.
            </>
          }
        >
          <Cs
            code={`var members = app.MapGroup("/api/members").WithTags("Members").RequireAuthorization();

members.MapGet("/{id:int}/loans",
    async Task<Results<Ok<List<LoanDto>>, NotFound>> (int id, LibraryDbContext db, CancellationToken ct) =>
    {
        if (!await db.Members.AnyAsync(m => m.Id == id, ct)) return TypedResults.NotFound();

        var loans = await db.Loans
            .Where(l => l.MemberId == id)
            .Select(l => new LoanDto(l.Id, l.Book.Title, l.DueOn))
            .ToListAsync(ct);
        return TypedResults.Ok(loans);
    });`}
          />
        </Exercise>
      </Topic>

      <Topic id="binding" no="15" title="Model Binding">
        <Tags level="Beginner" />
        <p>
          Model binding is the machinery that turns an HTTP request into C#
          parameters on your method or lambda.
        </p>
        <Cs
          code={`public record BorrowRequest(int BookId, int LoanDays);

// controller
[HttpPost("{memberId:int}/loans")]
public IActionResult Borrow(int memberId, [FromBody] BorrowRequest request,
                            [FromHeader(Name = "X-Client-Id")] string clientId) => Accepted();

// minimal API: [AsParameters] binds a whole record from route + query + services
public record BookQuery(string? Genre, bool? Available, int Page = 1, int PageSize = 20);

app.MapGet("/api/books", ([AsParameters] BookQuery query, LibraryDbContext db) => /* ... */);`}
        />
        <RefTable
          headers={['Source', 'Attribute', 'Inferred for…']}
          rows={[
            [
              'Route values',
              <code>[FromRoute]</code>,
              <>
                Parameters whose name appears in the template (
                <code>{'{id}'}</code>)
              </>,
            ],
            [
              'Query string',
              <code>[FromQuery]</code>,
              'Simple types (int, string, bool…) otherwise',
            ],
            [
              'Body (JSON)',
              <code>[FromBody]</code>,
              'Complex types on POST/PUT/PATCH/QUERY',
            ],
            ['Headers', <code>[FromHeader]</code>, 'Never: opt in'],
            [
              'Form fields / files',
              <code>[FromForm]</code>,
              <>
                <code>IFormFile</code> / <code>IFormFileCollection</code>
              </>,
            ],
            [
              'DI services',
              <code>[FromServices]</code>,
              'Registered services (minimal APIs infer this)',
            ],
          ]}
        />
        <Callout variant="warn">
          Only one parameter can bind from the body, because the request body
          stream can only be read once. Wrap several pieces of data in one DTO.
        </Callout>
      </Topic>

      <Topic id="validation" no="16" title="Validation (Now with Async Rules)">
        <Tags level="Intermediate" badges={['.NET 11']} />
        <p>
          Reject bad input before it touches your business logic. Validation
          that lives on the request type is reusable, testable, and documented
          in OpenAPI.
        </p>
        <h4>Built in: DataAnnotations, for controllers and minimal APIs</h4>
        <Cs
          code={`public record MemberSignupRequest(
    [Required, MaxLength(80)] string Name,
    [EmailAddress, UniqueEmail] string? Email,   // UniqueEmail is async -- see below
    [Range(1, 2)] int BranchId,                  // 1 = Downtown, 2 = Riverside
    bool Premium);

builder.Services.AddValidation();  // minimal APIs: validate parameters before the handler runs

app.MapPost("/api/members", (MemberSignupRequest request) => /* only runs if valid */);`}
        />
        <p>
          With <code>AddValidation()</code> (added in .NET 10), a source
          generator finds the types your endpoints accept and validates them,
          returning a <code>400</code> ProblemDetails response listing every
          error. For controllers, <code>[ApiController]</code> does the same
          automatically. <code>[ValidatableType]</code> and{' '}
          <code>[SkipValidation]</code> are no longer experimental in .NET 11,
          so you can drop any <code>ASP0029</code> suppressions.
        </p>
        <h4>New in .NET 11: asynchronous validation</h4>
        <p>
          Some rules need I/O, such as “is this email already registered?”. You
          can now write them as attributes or as whole-object validators, and
          the framework awaits them before your endpoint runs:
        </p>
        <Cs
          code={`public sealed class UniqueEmailAttribute : AsyncValidationAttribute
{
    // the synchronous path is abstract too; this rule only makes sense async
    protected override ValidationResult? IsValid(object? value, ValidationContext context) =>
        throw new InvalidOperationException("Validate this attribute with IsValidAsync.");

    protected override async Task<ValidationResult?> IsValidAsync(
        object? value, ValidationContext context, CancellationToken cancellationToken)
    {
        var db = context.GetRequiredService<LibraryDbContext>();

        if (value is string email && await db.Members.AnyAsync(m => m.Email == email, cancellationToken))
            return new ValidationResult("That email already has a library card.");

        return ValidationResult.Success;
    }
}`}
        />
        <p>
          For rules that span several properties, implement{' '}
          <code>IAsyncValidatableObject</code> and <code>yield return</code>{' '}
          results from an <code>IAsyncEnumerable</code>. Validators on the same
          member run concurrently, and collection items are validated in
          parallel. Error messages can be localized: call{' '}
          <code>AddLocalization()</code> before <code>AddValidation()</code>.
        </p>
        <Callout variant="warn">
          Async validation targets minimal APIs and Blazor forms. MVC’s{' '}
          <code>[ApiController]</code> model validation is still synchronous, so
          in controllers run async checks explicitly, or use FluentValidation.
        </Callout>
        <h4>FluentValidation, for complex and conditional rules</h4>
        <Cs
          code={`public class MemberSignupValidator : AbstractValidator<MemberSignupRequest>
{
    public MemberSignupValidator()
    {
        RuleFor(x => x.Name).NotEmpty().WithMessage("Name is required");

        // premium members get "your hold is ready" emails, so they must give one
        RuleFor(x => x.Email)
            .NotEmpty()
            .EmailAddress().WithMessage("Enter a valid email")
            .When(x => x.Premium);
    }
}

builder.Services.AddValidatorsFromAssemblyContaining<MemberSignupValidator>();

app.MapPost("/api/members", async (MemberSignupRequest req, IValidator<MemberSignupRequest> validator, CancellationToken ct) =>
{
    var result = await validator.ValidateAsync(req, ct);
    if (!result.IsValid) return Results.ValidationProblem(result.ToDictionary());
    // ...
    return Results.Ok();
});`}
        />
        <Callout>
          The old <code>FluentValidation.AspNetCore</code> auto-validation
          package is no longer maintained, and its authors recommend calling the
          validator explicitly as shown, or from an endpoint filter. That keeps
          async rules truly async and makes validation visible in the handler.
        </Callout>
      </Topic>

      <Topic
        id="di"
        no="17"
        title="Dependency Injection, Service Lifetimes & Keyed Services"
      >
        <Tags level="Intermediate" />
        <p>
          The built-in DI container hands every class its dependencies, instead
          of each class constructing them itself. That’s what makes code
          swappable and testable.
        </p>
        <Cs
          code={`builder.Services.AddScoped<ILoanService, LoanService>();      // one instance per HTTP request
builder.Services.AddSingleton<ILoanCounter, LoanCounter>();   // one instance for the app's whole lifetime
builder.Services.AddTransient<IDueDateCalculator, DueDateCalculator>(); // new instance every time

public class LoansController(ILoanService loans) : ControllerBase
{
    // primary constructor -- no manual field assignment needed
}`}
        />
        <RefTable
          headers={['Lifetime', 'Created', 'Good for']}
          rows={[
            [
              'Singleton',
              'Once, ever',
              'Caches, config objects, stateless clients, TimeProvider',
            ],
            [
              'Scoped',
              'Once per request',
              <>
                <code>DbContext</code>, per-request state, the current user
              </>,
            ],
            ['Transient', 'Every injection', 'Lightweight, stateless helpers'],
          ]}
        />
        <Callout variant="warn">
          <strong>Captive dependencies:</strong> injecting a Scoped service
          (like <code>DbContext</code>) into a Singleton keeps one DbContext
          alive forever and shares it across threads. In Development, ASP.NET
          Core’s scope validation throws at startup when it detects this. From a
          singleton or background service, inject{' '}
          <code>IServiceScopeFactory</code> and create a scope per unit of work.
        </Callout>
        <h4>Keyed services</h4>
        <p>
          Register several implementations of the same interface under different
          keys, and pick one at the injection site:
        </p>
        <Cs
          code={`builder.Services.AddKeyedSingleton<INotificationSender, EmailSender>("email");
builder.Services.AddKeyedSingleton<INotificationSender, SmsSender>("sms");

public class HoldsController([FromKeyedServices("email")] INotificationSender sender) : ControllerBase
{
    // resolves EmailSender specifically
}`}
        />
        <Exercise
          id="ans-di"
          prompt={
            <>
              <code>LoanCounter</code> is a Singleton that injects{' '}
              <code>LibraryDbContext</code> to count active loans. What goes
              wrong, and what are two fixes?
            </>
          }
        >
          <p>
            A Singleton capturing a Scoped <code>DbContext</code> means one
            context is shared by every request, forever. DbContext isn’t
            thread-safe, and its change tracker grows without bound. Fixes: (1)
            make <code>LoanCounter</code> Scoped; or (2) keep it Singleton and
            inject <code>IServiceScopeFactory</code> (or{' '}
            <code>{'IDbContextFactory<LibraryDbContext>'}</code>), creating a
            short-lived context inside each call.
          </p>
        </Exercise>
      </Topic>

      <Topic id="config" no="18" title="Configuration & the Options Pattern">
        <Tags level="Intermediate" badges={['.NET 11']} />
        <p>
          Strongly-typed settings beat scattering{' '}
          <code>Configuration["Some:Key"]</code> string lookups everywhere.
        </p>
        <Json
          code={`// appsettings.json
{
  "LoanPolicy": {
    "LoanDays": 14,
    "PremiumLoanDays": 28,
    "MaxActiveLoans": 5,
    "FinePerDayCents": 25
  }
}`}
        />
        <Cs
          code={`public class LoanPolicyOptions
{
    [Range(1, 60)] public int LoanDays { get; set; } = 14;
    [Range(1, 90)] public int PremiumLoanDays { get; set; } = 28;
    [Range(1, 20)] public int MaxActiveLoans { get; set; } = 5;
    public int FinePerDayCents { get; set; } = 25;

    [ConfigurationIgnore]   // .NET 11: computed, never bound from config
    public TimeSpan LoanPeriod => TimeSpan.FromDays(LoanDays);
}

builder.Services.AddOptions<LoanPolicyOptions>()
    .BindConfiguration("LoanPolicy")
    .ValidateDataAnnotations()
    .ValidateOnStart();   // a typo in production config fails at startup, not at 2 a.m.

public class LoanService(IOptions<LoanPolicyOptions> options)
{
    private readonly LoanPolicyOptions _policy = options.Value;
}`}
        />
        <ul>
          <li>
            <code>{'IOptions<T>'}</code>: read once and cached for the app’s
            lifetime.
          </li>
          <li>
            <code>{'IOptionsSnapshot<T>'}</code>: re-read per request (Scoped).
          </li>
          <li>
            <code>{'IOptionsMonitor<T>'}</code>: live-reloads when config
            changes. Good for feature flags that shouldn’t need a redeploy.
          </li>
        </ul>
        <h4>Where values come from (last one wins)</h4>
        <Bash
          code={`appsettings.json
  -> appsettings.{Environment}.json
    -> user secrets (Development only)
      -> environment variables      e.g. LoanPolicy__MaxActiveLoans=8   (double underscore = ":")
        -> command-line arguments   e.g. --LoanPolicy:MaxActiveLoans=8`}
        />
        <Deepdive>
          New in .NET 11:{' '}
          <code>{'OptionsBuilder<T>.Validate<TValidator>()'}</code> plugs in an{' '}
          <code>{'IValidateOptions<T>'}</code> implementation that’s registered
          in DI, so it can depend on other services. Source-generated options
          validators can also be async (
          <code>{'IAsyncValidateOptions<T>'}</code>).
        </Deepdive>
      </Topic>

      <Topic id="middleware" no="19" title="The Middleware Pipeline">
        <Tags level="Intermediate" />
        <p>
          Middleware is a chain of “onion layers”. Every request passes through
          them on the way in, and every response passes back through them on the
          way out.
        </p>
        <Cs
          code={`// inline middleware
app.Use(async (context, next) =>
{
    Console.WriteLine($"Incoming: {context.Request.Path}");
    await next(context);
    Console.WriteLine($"Outgoing: {context.Response.StatusCode}");
});

// reusable, class-based middleware
public class RequestTimingMiddleware(RequestDelegate next, ILogger<RequestTimingMiddleware> logger)
{
    public async Task InvokeAsync(HttpContext context)
    {
        var start = Stopwatch.GetTimestamp();
        await next(context);
        logger.LogInformation("{Method} {Path} -> {Status} in {Elapsed:0.0} ms",
            context.Request.Method, context.Request.Path, context.Response.StatusCode,
            Stopwatch.GetElapsedTime(start).TotalMilliseconds);
    }
}

app.UseMiddleware<RequestTimingMiddleware>();`}
        />
        <p>
          Order is not cosmetic. A typical, safe order for a Web API looks like
          this:
        </p>
        <Cs
          code={`app.UseExceptionHandler();      // 1. outermost: catches everything below it
app.UseHsts();                  // 2. production only
app.UseHttpsRedirection();
app.UseResponseCompression();
app.UseCors("AllowFrontend");   // 3. before auth, so preflight requests succeed
app.UseAuthentication();        // 4. who are you?
app.UseAuthorization();         // 5. may you do this?
app.UseRateLimiter();
app.UseOutputCache();
app.MapControllers();           // 6. endpoints last
app.MapHealthChecks("/health");`}
        />
        <Exercise
          id="ans-middleware"
          prompt={
            <>
              A teammate moved <code>UseAuthorization()</code> above{' '}
              <code>UseAuthentication()</code>. Every <code>[Authorize]</code>{' '}
              endpoint now returns 401, even with a valid token. Why?
            </>
          }
        >
          <p>
            Authorization runs before authentication has read the token, so{' '}
            <code>HttpContext.User</code> is still anonymous when the policy is
            evaluated. The request is challenged with 401. Middleware only sees
            what earlier middleware has already done.
          </p>
        </Exercise>
      </Topic>

      <Topic id="async" no="20" title="async/await & Cancellation">
        <Tags level="Intermediate" />
        <p>
          A Web API spends most of its time <em>waiting</em>: for the database,
          for another API, for disk. <code>async</code>/<code>await</code> lets
          the thread go back to the pool while it waits, so a handful of threads
          can serve thousands of concurrent requests.
        </p>
        <Cs
          code={`app.MapGet("/api/books/{id:int}", async (int id, LibraryDbContext db, CancellationToken ct) =>
{
    // ct is bound automatically to HttpContext.RequestAborted:
    // if the client disconnects, the database query is cancelled too.
    var book = await db.Books.AsNoTracking().FirstOrDefaultAsync(b => b.Id == id, ct);
    return book is null ? Results.NotFound() : Results.Ok(book.ToDto());
});`}
        />
        <RefTable
          headers={['Do', 'Don’t']}
          rows={[
            [
              <>
                Accept a <code>CancellationToken</code> and pass it to every
                async call
              </>,
              <>Ignore it, so abandoned requests keep the database busy</>,
            ],
            [
              <>
                <code>await</code> all the way up
              </>,
              <>
                Block with <code>.Result</code> or <code>.Wait()</code>. That
                starves the thread pool under load
              </>,
            ],
            [
              <>
                Use <code>Task.WhenAll</code> for independent calls to{' '}
                <em>different</em> services
              </>,
              <>
                Run parallel queries on the <em>same</em> <code>DbContext</code>
                . It isn’t thread-safe
              </>,
            ],
            [
              <>
                Return <code>Task</code> / <code>ValueTask</code>
              </>,
              <>
                Write <code>async void</code> (except event handlers). Its
                exceptions crash the process
              </>,
            ],
            [
              'Hand background work to a queue or hosted service',
              <>
                Fire-and-forget <code>_ = DoWorkAsync()</code> inside a request.
                The scope (and DbContext) is disposed under it
              </>,
            ],
          ]}
        />
        <Cs
          code={`// independent calls to different services can run concurrently
var bookTask   = isbnClient.LookupAsync(isbn, ct);
var coverTask  = coverClient.GetCoverUrlAsync(isbn, ct);
await Task.WhenAll(bookTask, coverTask);
var (metadata, coverUrl) = (bookTask.Result, coverTask.Result); // safe: both already completed`}
        />
        <Deepdive>
          ASP.NET Core has no <code>SynchronizationContext</code>, so you don’t
          need <code>ConfigureAwait(false)</code> in app code. Library authors
          still use it. Curious how <code>await</code> actually works under the
          hood? .NET 11 previews <strong>Runtime Async</strong>, which moves the
          state machine from the compiler into the runtime. See the Runtime &
          Observability module.
        </Deepdive>
        <Exercise
          id="ans-async"
          prompt={
            <>
              Find two bugs:{' '}
              <code>
                public LoanDto Get(int id) =&gt; _db.Loans.FirstAsync(l =&gt;
                l.Id == id).Result.ToDto();
              </code>
            </>
          }
        >
          <p>
            (1) <code>.Result</code> blocks a thread-pool thread while the
            database works. Make the method <code>async</code>, return{' '}
            <code>{'Task<LoanDto>'}</code>, and <code>await</code>. (2) No{' '}
            <code>CancellationToken</code>, so a disconnected client can’t
            cancel the query. Also, <code>FirstAsync</code> throws when nothing
            matches. Use <code>FirstOrDefaultAsync</code> and return 404.
          </p>
        </Exercise>
      </Topic>

      <ModuleTitle>Data Access</ModuleTitle>

      <Topic id="efcore" no="21" title="Entity Framework Core Basics">
        <Tags level="Beginner" badges={['EF Core 11']} />
        <p>
          EF Core is Microsoft’s ORM. It maps C# classes to database tables and
          turns LINQ into SQL. EF Core 11 requires .NET 11; if you need to stay
          on .NET 10 LTS, stay on EF Core 10.
        </p>
        <Bash
          code={`dotnet add package Microsoft.EntityFrameworkCore.SqlServer   # or .Npgsql / .Sqlite
dotnet add package Microsoft.EntityFrameworkCore.Design      # now required explicitly for migrations
dotnet tool install --global dotnet-ef`}
        />
        <Cs
          code={`public class Book
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Isbn { get; set; } = "";
    public int PublishedYear { get; set; }
    public int CopiesAvailable { get; set; }
}

public class LibraryDbContext(DbContextOptions<LibraryDbContext> options) : DbContext(options)
{
    public DbSet<Book> Books => Set<Book>();
}

builder.Services.AddDbContext<LibraryDbContext>(opt =>
    opt.UseSqlServer(builder.Configuration.GetConnectionString("LibraryDb")));`}
        />
        <Cs
          code={`// read-only list: no tracking, and project to exactly the columns the client needs
var catalog = await db.Books
    .AsNoTracking()
    .Where(b => b.PublishedYear < 1900)
    .OrderBy(b => b.Title)
    .Select(b => new BookDto(b.Id, b.Title, b.PublishedYear, b.CopiesAvailable > 0))
    .ToListAsync(ct);

// update: load (tracked), change, save -- EF works out the UPDATE statement
var book = await db.Books.FindAsync([id], ct);
book!.CopiesAvailable--;
await db.SaveChangesAsync(ct);`}
        />
        <Deepdive>
          <strong>Tracking vs. no-tracking:</strong> a tracked query keeps a
          snapshot of every entity so <code>SaveChanges</code> can detect
          changes. That costs memory and CPU you don’t need for reads. Use{' '}
          <code>.AsNoTracking()</code> (or project with <code>Select</code>) for
          any query you only read.
        </Deepdive>
        <Callout variant="warn">
          <strong>EF Core 11 defaults:</strong> <code>UseSqlServer</code> now
          assumes SQL Server 2022 (compatibility level 160) and can emit{' '}
          <code>LEAST</code>/<code>GREATEST</code>. On SQL Server 2019 or older,
          set <code>o =&gt; o.UseCompatibilityLevel(150)</code>. It also ships
          with Microsoft.Data.SqlClient 7. If you sign in with Entra ID, add the{' '}
          <code>Microsoft.Data.SqlClient.Extensions.Azure</code> package.
        </Callout>
      </Topic>

      <Topic id="efrelations" no="22" title="Relationships & Migrations">
        <Tags level="Intermediate" badges={['EF Core 11']} />
        <p>
          Real schemas have foreign keys, and they change over time. Migrations
          version both. A loan needs a book and a member, so the schema grows
          those two entities here.
        </p>
        <Cs
          code={`public class Member
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string? Email { get; set; }
    public List<Loan> Loans { get; set; } = [];
}

public class Loan
{
    public int Id { get; set; }
    public int BookId { get; set; }
    public Book Book { get; set; } = null!;
    public int MemberId { get; set; }
    public Member Member { get; set; } = null!;
    public DateTimeOffset BorrowedOn { get; set; }
    public DateTimeOffset DueOn { get; set; }
    public DateTimeOffset? ReturnedOn { get; set; }
}

protected override void OnModelCreating(ModelBuilder builder)
{
    builder.Entity<Book>().HasIndex(b => b.Isbn).IsUnique();
    builder.Entity<Loan>()
        .HasOne(l => l.Book)
        .WithMany()
        .HasForeignKey(l => l.BookId);
}`}
        />
        <Bash
          code={`dotnet ef migrations add InitialCreate
dotnet ef database update

# EF Core 11: scaffold AND apply in one step (compiled on the fly with Roslyn)
dotnet ef database update AddHolds --add

# EF Core 11: remove the last migration without touching the database
dotnet ef migrations remove --offline`}
        />
        <p>
          Load related data explicitly with <code>.Include()</code> to avoid the
          classic “N+1 query” problem, where you run one query for the list plus
          one more per row:
        </p>
        <Cs
          code={`var loans = await db.Loans.Include(l => l.Book).Include(l => l.Member).ToListAsync(ct);`}
        />
        <h4>EF Core 11 tooling that teams will love</h4>
        <ul>
          <li>
            <strong>Divergent migrations become merge conflicts.</strong> The
            model snapshot records the latest migration ID. If two branches each
            add a migration, Git flags a conflict instead of letting both slip
            through.
          </li>
          <li>
            <strong>
              <code>.config/dotnet-ef.json</code>
            </strong>{' '}
            stores defaults like <code>project</code> and{' '}
            <code>startupProject</code>, so you stop typing{' '}
            <code>--project src/Library.Infrastructure</code> on every command.
          </li>
          <li>
            <code>--context "*"</code> targets every DbContext in the project at
            once, for list, script, update, and drop.
          </li>
          <li>
            <code>ExcludeForeignKeyFromMigrations()</code> keeps a relationship
            in the model but skips the database constraint. That’s handy for
            legacy databases.
          </li>
        </ul>
        <Callout variant="warn">
          Avoid calling <code>db.Database.Migrate()</code> at startup when
          several instances deploy at once. Generate an idempotent script (
          <code>dotnet ef migrations script --idempotent</code>) or a migration
          bundle (<code>dotnet ef migrations bundle</code>) and run it as a
          deployment step. Since EF Core 9, pending model changes without a
          migration throw. In EF Core 11, calling <code>Migrate()</code> when
          the assembly contains no migrations throws too.
        </Callout>
      </Topic>

      <Topic
        id="efcore10"
        no="23"
        title="JSON Columns, Named Filters & LeftJoin"
      >
        <Tags level="Intermediate" badges={['EF Core 10']} />
        <p>
          EF Core 10 shipped several additions that solve problems developers
          had hit for years. All of them carry forward into EF Core 11.
        </p>
        <h4>Complex types mapped to a JSON column</h4>
        <Cs
          code={`public record BookDetails(int Pages, string Publisher, string? Edition);

modelBuilder.Entity<Book>(entity =>
{
    entity.ComplexProperty(b => b.Details, c => c.ToJson());
});

// queryable straight through the JSON column:
var longReads = await db.Books.Where(b => b.Details.Pages > 500).ToListAsync(ct);`}
        />
        <Callout>
          Prefer complex types over owned types for JSON. In EF Core 11, owned
          JSON <em>collections</em> without an explicit key produce an
          obsolescence warning. Switch them to{' '}
          <code>ComplexCollection(..., b =&gt; b.ToJson())</code>.
        </Callout>
        <h4>Named query filters: several per entity, toggled independently</h4>
        <Cs
          code={`modelBuilder.Entity<Book>()
    .HasQueryFilter("ActiveOnly", b => !b.IsWithdrawn)
    .HasQueryFilter("BranchFilter", b => b.BranchId == currentBranchId);

// keep the active-only filter, but ignore the branch filter for this one query
// (e.g. searching Downtown and Riverside together):
var allBranches = db.Books.IgnoreQueryFilters(["BranchFilter"]);`}
        />
        <h4>LeftJoin, RightJoin & bulk updates</h4>
        <Cs
          code={`// every book, with its author's name when there is an author row
var query = db.Books
    .LeftJoin(db.Authors, b => b.AuthorId, a => a.Id, (b, a) => new { b.Title, Author = a!.Name });

// ExecuteUpdateAsync runs one UPDATE statement without loading entities.
// Its setters can be a regular lambda, so you can add setters conditionally:
await db.Books
    .Where(b => b.PublishedYear < 1850)
    .ExecuteUpdateAsync(s =>
    {
        s.SetProperty(b => b.IsRare, true);
        if (flagForConservation)
            s.SetProperty(b => b.NeedsConservation, true);
    }, ct);`}
        />
        <Callout variant="warn">
          The values inside <code>SetProperty</code> are still translated to
          SQL. You can branch on <em>which</em> setters to add, but you can’t
          call arbitrary C# methods per row.
        </Callout>
        <Callout>
          EF Core 10 also redacts inline SQL constants from logs by default, and
          added SQL Server vector search (
          <code>EF.Functions.VectorDistance</code>) for embedding-based “readers
          who liked Dracula also liked…” recommendations.
        </Callout>
      </Topic>

      <Topic
        id="efcore11"
        no="24"
        title="EF Core 11: FullJoin, MaxBy & Smarter SQL"
      >
        <Tags level="Advanced" badges={['EF Core 11', '.NET 11']} />
        <h4>FullJoin: keep unmatched rows from both sides</h4>
        <p>
          .NET 11 adds LINQ <code>FullJoin</code>, and EF Core 11 translates it
          to <code>FULL JOIN</code>. The textbook use is reconciliation. Here, a
          stocktake compares the catalog against what the shelf scanner actually
          found:
        </p>
        <Cs
          code={`var stocktake = await db.Books
    .FullJoin(db.ShelfScans,
        book => book.Isbn,
        scan => scan.Isbn,
        (book, scan) => new
        {
            Isbn   = book != null ? book.Isbn : scan!.Isbn,
            Status = book == null ? "On shelf but not in catalog"
                   : scan == null ? "In catalog but missing from shelf"
                   : "OK"
        })
    .Where(r => r.Status != "OK")
    .ToListAsync(ct);`}
        />
        <h4>MaxBy / MinBy: the element, not just the value</h4>
        <Cs
          code={`// the member with the most loans -- translated to ORDER BY ... DESC + TOP(1)
var topReader = await db.Members.MaxByAsync(m => m.Loans.Count(), ct);`}
        />
        <h4>Complex types: lambda chaining, keys and indexes</h4>
        <Cs
          code={`modelBuilder.Entity<Book>()
    .Property(b => b.Details.Publisher)   // no more ComplexProperty(...).Property(...)
    .HasMaxLength(200);

modelBuilder.Entity<Book>()
    .HasIndex(b => b.Details.Publisher);  // indexes (and keys) on complex-type properties`}
        />
        <h4>SQL Server 2025 and JSON</h4>
        <Cs
          code={`// target SQL Server 2025 and Contains() over a JSON primitive collection becomes JSON_CONTAINS,
// which can use a JSON index
opt.UseSqlServer(conn, o => o.UseCompatibilityLevel(170));

var gothic = await db.Books.Where(b => b.Tags.Contains("gothic")).ToListAsync(ct);

// does this JSON document have the path at all?
var withEdition = db.Books.Where(b => EF.Functions.JsonPathExists(b.RawMetadata, "$.edition"));`}
        />
        <h4>Full-text search with ranking</h4>
        <Cs
          code={`modelBuilder.HasFullTextCatalog("ftCatalog");          // migrations create the catalog + index
modelBuilder.Entity<Book>()
    .HasFullTextIndex(b => b.Summary)
    .UseKeyIndex("PK_Books")
    .UseCatalog("ftCatalog");

var hits = await db.Books
    .FreeTextTable("obsessive whale hunt", b => b.Summary)
    .OrderByDescending(r => r.Rank)
    .Take(10)
    .Select(r => r.Value)
    .ToListAsync(ct);`}
        />
        <h4>Faster SQL with no code changes</h4>
        <ul>
          <li>
            Unneeded joins to reference navigations are pruned in split queries,
            and redundant <code>ORDER BY</code> keys are dropped. The EF team
            measured 22–29% faster queries in common <code>Include</code>{' '}
            scenarios.
          </li>
          <li>
            No-op <code>CAST</code>s are stripped, so indexes on value-converted
            columns can be used again.
          </li>
          <li>
            <code>GroupBy</code> translates more shapes, including navigation
            access over a per-group top row.
          </li>
          <li>
            Temporal-table period columns can be regular CLR properties.
            Inheritance (TPT/TPC) now works with complex types and JSON columns.
          </li>
        </ul>
        <Callout variant="warn">
          Split queries now throw <code>DbQueryConcurrencyException</code>{' '}
          instead of silently returning empty collections when data changes
          between their statements. Retry, use a snapshot transaction, or switch
          to <code>AsSingleQuery()</code>. Vector indexes and approximate{' '}
          <code>VectorSearch()</code> are available but{' '}
          <strong>experimental</strong>.
        </Callout>
      </Topic>

      <Topic
        id="concurrency"
        no="25"
        title="Transactions & Optimistic Concurrency"
      >
        <Tags level="Advanced" />
        <p>
          Two members click “Borrow” on the last copy of <em>Moby-Dick</em> in
          the same millisecond. Read-then-write code lets both succeed:
        </p>
        <Cs
          code={`// RACE: both requests read CopiesAvailable == 1, both decrement, both create a loan
var book = await db.Books.FindAsync([bookId], ct);
if (book!.CopiesAvailable > 0) { book.CopiesAvailable--; db.Loans.Add(loan); }
await db.SaveChangesAsync(ct);`}
        />
        <h4>Fix 1: an atomic, conditional update</h4>
        <Cs
          code={`var claimed = await db.Books
    .Where(b => b.Id == bookId && b.CopiesAvailable > 0)
    .ExecuteUpdateAsync(s => s.SetProperty(b => b.CopiesAvailable, b => b.CopiesAvailable - 1), ct);

if (claimed == 0) return new NoCopiesLeft(bookId, null);  // someone else got it -- a union case`}
        />
        <h4>Fix 2: a concurrency token</h4>
        <Cs
          code={`public class Book
{
    // ...
    [Timestamp] public byte[] RowVersion { get; set; } = [];  // SQL Server rowversion
}

try
{
    book.CopiesAvailable--;
    await db.SaveChangesAsync(ct);   // UPDATE ... WHERE Id = @id AND RowVersion = @original
}
catch (DbUpdateConcurrencyException)
{
    return TypedResults.Conflict(new ProblemDetails { Title = "The book changed; please retry." });
}`}
        />
        <h4>Transactions across several operations</h4>
        <Cs
          code={`// one SaveChanges is already a transaction. You need an explicit one when you combine
// ExecuteUpdate/raw SQL with tracked changes, or several SaveChanges calls.
var strategy = db.Database.CreateExecutionStrategy();   // required with EnableRetryOnFailure
await strategy.ExecuteAsync(async () =>
{
    await using var tx = await db.Database.BeginTransactionAsync(ct);

    var claimed = await db.Books
        .Where(b => b.Id == bookId && b.CopiesAvailable > 0)
        .ExecuteUpdateAsync(s => s.SetProperty(b => b.CopiesAvailable, b => b.CopiesAvailable - 1), ct);
    if (claimed == 0) return;

    db.Loans.Add(new Loan { BookId = bookId, MemberId = memberId, DueOn = dueOn });
    await db.SaveChangesAsync(ct);
    await tx.CommitAsync(ct);
});`}
        />
        <Deepdive>
          The same idea exists at the HTTP level. Return an <code>ETag</code>{' '}
          (e.g. the row version as Base64) on <code>GET</code>, and require{' '}
          <code>If-Match</code> on <code>PUT</code>. If the client edited a
          stale copy, answer <code>412 Precondition Failed</code>.
        </Deepdive>
      </Topic>

      <Topic id="dapper" no="26" title="Dapper: the Lightweight Alternative">
        <Tags level="Intermediate" />
        <p>
          Sometimes a full ORM is more than you need. Dapper maps raw SQL
          results to objects quickly, with none of EF’s tracking machinery.
        </p>
        <Cs
          code={`await using var connection = new SqlConnection(connectionString);
var available = await connection.QueryAsync<Book>(new CommandDefinition(
    "SELECT Id, Title, CopiesAvailable FROM Books WHERE CopiesAvailable >= @MinCopies",
    new { MinCopies = 1 },
    cancellationToken: ct));`}
        />
        <p>
          Rule of thumb: reach for EF Core when you want migrations, change
          tracking, and LINQ. Reach for Dapper when you already know exactly
          which query to run and just need it fast, such as reporting endpoints
          or hand-tuned stored procedures. Many teams use both. Always use
          parameters (<code>@MinCopies</code>), never string concatenation, to
          stay safe from SQL injection.
        </p>
      </Topic>

      <Topic id="repository" no="27" title="Repository & Unit of Work Pattern">
        <Tags level="Intermediate" />
        <p>
          This is a layer of abstraction between your business logic and EF
          Core. It’s useful in some codebases and redundant in others.
        </p>
        <Cs
          code={`public interface IBookRepository
{
    Task<Book?> GetByIdAsync(int id, CancellationToken ct);
    Task AddAsync(Book book, CancellationToken ct);
}

public class BookRepository(LibraryDbContext db) : IBookRepository
{
    public Task<Book?> GetByIdAsync(int id, CancellationToken ct) => db.Books.FindAsync([id], ct).AsTask();
    public async Task AddAsync(Book book, CancellationToken ct) { db.Books.Add(book); await db.SaveChangesAsync(ct); }
}`}
        />
        <Callout variant="warn">
          <code>DbContext</code> already <em>is</em> a unit of work, and each{' '}
          <code>DbSet</code> is a repository. A custom repository earns its
          place when you need to hide a second data source or enforce aggregate
          boundaries. It isn’t a mandatory layer. Integration tests against a
          real database (see Testing) usually beat mocking a repository.
        </Callout>
      </Topic>

      <ModuleTitle>API Design & Contracts</ModuleTitle>

      <Topic id="dtos" no="28" title="DTOs & Object Mapping">
        <Tags level="Beginner" />
        <p>
          Never return your EF entities directly from an API. A Data Transfer
          Object (DTO) controls exactly what the outside world sees, and lets
          the database schema change without breaking clients.
        </p>
        <Cs
          code={`// no replacement cost, row versions, or internal flags leak out -- just what a catalog page needs
public record BookDto(int Id, string Title, int PublishedYear, bool IsAvailable);

public static class BookMappings
{
    // C# 14 extension block: book.ToDto() for in-memory objects
    extension(Book book)
    {
        public BookDto ToDto() => new(book.Id, book.Title, book.PublishedYear, book.CopiesAvailable > 0);
    }

    // an Expression for IQueryable projections, so EF translates it to SQL
    public static readonly Expression<Func<Book, BookDto>> AsDto =
        b => new BookDto(b.Id, b.Title, b.PublishedYear, b.CopiesAvailable > 0);
}

var page = await db.Books.OrderBy(b => b.Title).Select(BookMappings.AsDto).ToListAsync(ct);`}
        />
        <p>
          Hand-written mapping is explicit, fast, debuggable, and AOT-friendly.
          It’s the default most teams return to. If the boilerplate grows, pick
          a library deliberately:
        </p>
        <RefTable
          headers={['Library', 'How it works', 'Note']}
          rows={[
            [
              <strong>Mapperly</strong>,
              'Source generator: writes the mapping code at compile time',
              'No reflection, Native AOT-safe, and you can read the generated code',
            ],
            [
              <strong>Mapster</strong>,
              <>
                <code>book.Adapt&lt;BookDto&gt;()</code>, runtime or codegen
              </>,
              'Low ceremony, fast',
            ],
            [
              <strong>AutoMapper</strong>,
              'Runtime, profile-based conventions',
              'Commercial license since v15 (July 2025), with a free Community tier for small companies. Check eligibility',
            ],
          ]}
        />
        <Exercise
          id="ans-dtos"
          prompt={
            <>
              Why does <code>db.Books.Select(b =&gt; b.ToDto())</code> work in
              memory but fail, or silently fetch every column, when used against
              EF Core?
            </>
          }
        >
          <p>
            EF Core can’t look inside a compiled method call like{' '}
            <code>ToDto()</code>. It can only translate expression trees. It
            either throws or evaluates the method on the client after selecting
            the full entity. Use the{' '}
            <code>{'Expression<Func<Book, BookDto>>'}</code> (or an inline{' '}
            <code>new BookDto(...)</code>) so the projection becomes a{' '}
            <code>SELECT</code> of just those columns.
          </p>
        </Exercise>
      </Topic>

      <Topic id="pagination" no="29" title="Pagination, Filtering & Sorting">
        <Tags level="Intermediate" />
        <p>
          Never return an unbounded list. The catalog has 40,000 books, and a
          client asking for “all of them” would hurt both the database and the
          network.
        </p>
        <Cs
          code={`public record BookQuery(string? Genre, bool? Available, string? Sort, int Page = 1, int PageSize = 20);
public record PagedResult<T>(IReadOnlyList<T> Items, int Page, int PageSize, int TotalCount);

app.MapGet("/api/books", async ([AsParameters] BookQuery q, LibraryDbContext db, CancellationToken ct) =>
{
    var pageSize = Math.Clamp(q.PageSize, 1, 100);   // never trust the client's page size
    var page = Math.Max(q.Page, 1);

    var query = db.Books.AsNoTracking();
    if (q.Genre is not null)  query = query.Where(b => b.Genre == q.Genre);
    if (q.Available == true)  query = query.Where(b => b.CopiesAvailable > 0);

    // whitelist sort keys -- never build ORDER BY from raw client strings
    query = q.Sort switch
    {
        "year"  => query.OrderBy(b => b.PublishedYear).ThenBy(b => b.Id),
        "-year" => query.OrderByDescending(b => b.PublishedYear).ThenBy(b => b.Id),
        _       => query.OrderBy(b => b.Title).ThenBy(b => b.Id),
    };

    var total = await query.CountAsync(ct);
    var items = await query.Skip((page - 1) * pageSize).Take(pageSize).Select(BookMappings.AsDto).ToListAsync(ct);
    return TypedResults.Ok(new PagedResult<BookDto>(items, page, pageSize, total));
});`}
        />
        <h4>Offset vs. keyset (cursor) pagination</h4>
        <Cs
          code={`// keyset: "give me 20 books after id 4180" -- uses the index, constant speed on page 2,000
var next = await db.Books
    .Where(b => b.Id > afterId)
    .OrderBy(b => b.Id)
    .Take(20)
    .Select(BookMappings.AsDto)
    .ToListAsync(ct);`}
        />
        <RefTable
          headers={['Offset (Skip/Take)', 'Keyset (WHERE id > cursor)']}
          rows={[
            [
              'Simple; supports “jump to page 37”; shows total pages',
              'Constant speed at any depth; stable while rows are inserted',
            ],
            [
              'Slows down on deep pages (the database still walks the skipped rows)',
              'Next/previous only; the cursor must follow a unique, indexed sort',
            ],
          ]}
        />
        <Exercise
          id="ans-pagination"
          prompt={
            <>
              Why does every sort above end with{' '}
              <code>.ThenBy(b =&gt; b.Id)</code>?
            </>
          }
        >
          <p>
            Many books share a title or year. Without a unique tie-breaker, the
            database may return equal rows in a different order on each query,
            so a book can appear on two pages or on none. Adding the primary key
            makes the order deterministic.
          </p>
        </Exercise>
      </Topic>

      <Topic
        id="json"
        no="30"
        title="JSON Serialization, Unions & Polymorphism"
      >
        <Tags level="Intermediate" badges={['.NET 11']} />
        <p>
          ASP.NET Core serializes with <code>System.Text.Json</code> using “web
          defaults”: camelCase property names and case-insensitive reading.
          Configure it once:
        </p>
        <Cs
          code={`builder.Services.ConfigureHttpJsonOptions(o =>          // minimal APIs
{
    o.SerializerOptions.Converters.Add(new JsonStringEnumConverter());   // "Horror", not 4
    o.SerializerOptions.DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull;
});
// controllers: builder.Services.AddControllers().AddJsonOptions(o => { /* same */ });`}
        />
        <h4>Unions on the wire (new in .NET 11)</h4>
        <Cs
          code={`public union BookIdOrIsbn(int, string);
// serializes as just the value:  3   or   "978-0142437247"

// for record cases, a structural classifier picks the case from the JSON's property names
[JsonUnion(TypeClassifier = typeof(JsonUnionTypeStructuralClassifier))]
public union LibraryCard(PhysicalCard, DigitalCard);

public sealed record PhysicalCard(string Barcode, string Branch);
public sealed record DigitalCard(string Email, DateOnly ExpiresOn);

// {"barcode":"MS-00412","branch":"Riverside"}  ->  PhysicalCard
// {"email":"ada@example.com","expiresOn":"2027-01-31"}  ->  DigitalCard`}
        />
        <p>
          The structural classifier matches on root-level property names and{' '}
          <code>required</code> properties. It throws a{' '}
          <code>JsonException</code> if zero or several cases match, so keep the
          cases’ shapes distinguishable. In OpenAPI, the union appears as{' '}
          <code>anyOf</code>.
        </p>
        <h4>Closed hierarchies: polymorphism without a type list</h4>
        <Cs
          code={`[JsonPolymorphic(InferClosedTypePolymorphism = true)]
public closed record LoanStatus;
public record Active(DateTimeOffset DueOn) : LoanStatus;
public record Overdue(int DaysLate) : LoanStatus;
// no [JsonDerivedType(...)] per subtype -- the compiler already knows them all`}
        />
        <h4>Source generation (fast startup, required for Native AOT)</h4>
        <Cs
          code={`[JsonSerializable(typeof(BookDto))]
[JsonSerializable(typeof(PagedResult<BookDto>))]
internal partial class LibraryJsonContext : JsonSerializerContext { }

builder.Services.ConfigureHttpJsonOptions(o =>
    o.SerializerOptions.TypeInfoResolverChain.Insert(0, LibraryJsonContext.Default));`}
        />
        <Callout variant="new">
          <strong>Also new in .NET 11:</strong>{' '}
          <code>JsonNamingPolicy.PascalCase</code>, a{' '}
          <code>[JsonNamingPolicy]</code> attribute, type-level{' '}
          <code>[JsonIgnore]</code>, open-generic converters, and JSON Lines
          output (see Streaming).
        </Callout>
      </Topic>

      <Topic
        id="openapi"
        no="31"
        title="API Documentation: OpenAPI 3.2 & Scalar"
      >
        <Tags level="Beginner" badges={['.NET 11']} />
        <p>
          ASP.NET Core generates an OpenAPI document natively from your
          endpoints, with no third-party package needed for the document itself.
        </p>
        <Cs
          code={`builder.Services.AddOpenApi();   // .NET 11: emits OpenAPI 3.2 by default

var app = builder.Build();
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();            // /openapi/v1.json
}

books.MapGet("/{id:int}", GetBook)
    .WithSummary("Get one book")
    .WithDescription("Returns 404 if the book was withdrawn or never existed.")
    .ProducesProblem(StatusCodes.Status404NotFound);`}
        />
        <Callout variant="new">
          <strong>OpenAPI 3.2 is the default in .NET 11.</strong> It can
          describe the HTTP <code>QUERY</code> method, per-event payloads of
          Server-Sent Event streams (<code>itemSchema</code>), and binary file
          responses. Members marked <code>[Obsolete]</code> now appear as{' '}
          <code>deprecated: true</code> automatically. If a gateway or client
          generator can’t read 3.2 yet, pin an older version:
        </Callout>
        <Cs
          code={`builder.Services.AddOpenApi(options =>
{
    options.OpenApiVersion = Microsoft.OpenApi.OpenApiSpecVersion.OpenApi3_1;
});`}
        />
        <Callout variant="warn">
          This upgrade moves to <code>Microsoft.OpenApi</code> 3.x. If you wrote
          custom document or schema transformers, check the Microsoft.OpenApi
          upgrade guide. Some object-model APIs changed.
        </Callout>
        <h4>An interactive UI</h4>
        <p>
          The native package produces the <em>document</em> only. For a
          browsable explorer:
        </p>
        <Cs
          code={`// dotnet add package Scalar.AspNetCore
using Scalar.AspNetCore;

app.MapOpenApi();
app.MapScalarApiReference(); // browse at /scalar/v1`}
        />
        <p>
          Prefer the classic Swagger UI?{' '}
          <code>Swashbuckle.AspNetCore.SwaggerUI</code> works against the same
          document. You can also generate the document at <em>build</em> time
          with <code>Microsoft.Extensions.ApiDescription.Server</code>. .NET 11
          adds <code>&lt;OpenApiGenerationEnvironment&gt;</code> to choose which
          environment’s configuration is used. Commit the file and feed it to a
          client generator such as Kiota or NSwag, and the frontend gets typed
          clients for free.
        </p>
      </Topic>

      <Topic id="versioning" no="32" title="API Versioning">
        <Tags level="Intermediate" />
        <p>
          Once real consumers depend on your contract, you can’t just change it.
          You version it.
        </p>
        <Callout>
          <strong>Asp.Versioning.Mvc</strong> (controllers) and{' '}
          <strong>Asp.Versioning.Http</strong> (minimal APIs) are the
          community-maintained successors to Microsoft’s original versioning
          packages.
        </Callout>
        <Cs
          code={`builder.Services.AddApiVersioning(opt =>
{
    opt.DefaultApiVersion = new ApiVersion(1, 0);
    opt.AssumeDefaultVersionWhenUnspecified = true;
    opt.ReportApiVersions = true;   // api-supported-versions / api-deprecated-versions headers
});

// controllers
[ApiVersion("2.0")]
[Route("api/v{version:apiVersion}/[controller]")]
public class BooksV2Controller : ControllerBase { }

// minimal APIs
var versions = app.NewApiVersionSet().HasApiVersion(new ApiVersion(1)).HasApiVersion(new ApiVersion(2)).Build();
app.MapGet("/api/v{version:apiVersion}/books", SearchBooksV2)
   .WithApiVersionSet(versions)
   .MapToApiVersion(2);`}
        />
        <p>
          The cheapest version is the one you never need. Additive changes, such
          as new optional fields, new endpoints, or new enum values that clients
          ignore, don’t break anyone. Version when you must <em>remove</em> or{' '}
          <em>change the meaning</em> of something, and announce deprecations
          before you delete.
        </p>
      </Topic>

      <Topic
        id="streaming"
        no="33"
        title="Streaming: Server-Sent Events, JSON Lines & IAsyncEnumerable"
      >
        <Tags level="Advanced" badges={['.NET 10', '.NET 11']} />
        <p>
          Not every response is “compute everything, then send it”. Streaming
          sends data as it becomes available, which means less memory, a faster
          first byte, and live updates.
        </p>
        <h4>1. IAsyncEnumerable: stream a big JSON array</h4>
        <Cs
          code={`// rows are serialized as they arrive from the database -- never buffered into a List
app.MapGet("/api/books/all", (LibraryDbContext db) =>
    db.Books.AsNoTracking().Select(BookMappings.AsDto).AsAsyncEnumerable());`}
        />
        <h4>2. Server-Sent Events: a live circulation feed</h4>
        <Cs
          code={`app.MapGet("/api/circulation/live", (CirculationFeed feed, CancellationToken ct) =>
    TypedResults.ServerSentEvents(Events(feed, ct)));

static async IAsyncEnumerable<SseItem<LoanDto>> Events(
    CirculationFeed feed, [EnumeratorCancellation] CancellationToken ct = default)
{
    await foreach (var loan in feed.ReadAllAsync(ct))
        yield return new SseItem<LoanDto>(loan, eventType: "loan") { EventId = loan.Id.ToString() };
}`}
        />
        <p>
          The browser consumes it with the built-in <code>EventSource</code>{' '}
          API, with automatic reconnects and no library. In .NET 11, OpenAPI 3.2
          documents the per-event payload, so generated clients know each event
          is a <code>LoanDto</code>.
        </p>
        <Callout variant="warn">
          Return the stream through <code>TypedResults.ServerSentEvents</code>.
          A handler that returns <code>{'IAsyncEnumerable<SseItem<T>>'}</code>{' '}
          directly is serialized as a plain JSON array.
        </Callout>
        <h4>3. JSON Lines: an export that never buffers (new in .NET 11)</h4>
        <Cs
          code={`app.MapGet("/api/loans/export", async (HttpContext http, LibraryDbContext db, CancellationToken ct) =>
{
    http.Response.ContentType = "application/jsonl";
    await JsonSerializer.SerializeAsyncEnumerable(
        http.Response.BodyWriter,
        db.Loans.AsNoTracking().Select(l => new LoanDto(l.Id, l.Book.Title, l.DueOn)).AsAsyncEnumerable(),
        topLevelValues: true,          // one JSON object per line, instead of one big array
        cancellationToken: ct);
});`}
        />
        <RefTable
          headers={['Need', 'Pick']}
          rows={[
            [
              'Large result set, consumed once',
              <>
                <code>IAsyncEnumerable</code> or JSON Lines
              </>,
            ],
            [
              'Server → browser notifications, one direction',
              'Server-Sent Events: plain HTTP, proxy-friendly',
            ],
            [
              'Two-way, groups, presence, fallbacks',
              'SignalR (see Architecture at Scale)',
            ],
            [
              'Streaming tokens from an LLM to a UI',
              'SSE. It’s what most AI chat UIs use',
            ],
          ]}
        />
      </Topic>

      <Topic id="files" no="34" title="File Uploads & Downloads">
        <Tags level="Intermediate" />
        <p>
          Librarians upload cover images. Members download a PDF of their loan
          history. Files need extra care, because both the content and its
          metadata come from the client.
        </p>
        <Cs
          code={`app.MapPost("/api/books/{id:int}/cover", async (int id, IFormFile cover, CancellationToken ct) =>
{
    if (cover.Length is 0 or > 2_000_000) return Results.BadRequest("Cover must be under 2 MB.");

    var extension = cover.ContentType switch
    {
        "image/jpeg" => ".jpg",
        "image/png"  => ".png",
        _            => null,
    };
    if (extension is null) return Results.BadRequest("JPEG or PNG only.");

    // never trust cover.FileName -- it can contain paths like ..\\..\\web.config
    var path = Path.Combine(coversRoot, $"{id}-{Guid.NewGuid():N}{extension}");
    await using var target = File.Create(path);
    await cover.CopyToAsync(target, ct);
    return Results.NoContent();
})
.RequireAuthorization("ManageBooks")
.DisableAntiforgery();   // token-authenticated API called by an app, not a browser form`}
        />
        <Cs
          code={`app.MapGet("/api/members/{id:int}/history.pdf", async (int id, HistoryReport report, CancellationToken ct) =>
{
    Stream pdf = await report.RenderAsync(id, ct);
    return TypedResults.File(pdf, "application/pdf", fileDownloadName: $"loans-{id}.pdf");
});

// static files on disk, with HTTP range requests (resumable downloads, video seeking)
app.MapGet("/covers/{name}", (string name) =>
    TypedResults.PhysicalFile(Path.Combine(coversRoot, Path.GetFileName(name)), "image/jpeg", enableRangeProcessing: true));`}
        />
        <Callout variant="warn">
          Minimal APIs that bind <code>IFormFile</code> or forms validate an
          antiforgery token by default, to protect cookie-authenticated browser
          forms. For a bearer-token API, opt out with{' '}
          <code>.DisableAntiforgery()</code> as shown. For large uploads, set a
          request size limit and stream straight to blob storage instead of
          local disk.
        </Callout>
      </Topic>

      <ModuleTitle>Security</ModuleTitle>

      <Topic id="jwt" no="35" title="Authentication with JWT Bearer Tokens">
        <Tags level="Intermediate" />
        <p>
          Authentication answers “who are you?”. JWTs are the most common way a
          stateless API answers it: the client sends{' '}
          <code>Authorization: Bearer &lt;token&gt;</code> and the API checks
          the token’s signature and claims on every request.
        </p>
        <Callout>
          <strong>Microsoft.AspNetCore.Authentication.JwtBearer</strong>{' '}
          validates a signed token on every request, without the server keeping
          session state.
        </Callout>
        <Cs
          code={`// production: let an identity provider (Entra ID, Auth0, Keycloak, Duende...) issue tokens
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.Authority = "https://login.maplestreet.example";  // discovers signing keys automatically
        options.Audience  = "library-api";
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
        };
    });`}
        />
        <Bash
          code={`# development: mint test tokens for your API (now works with file-based apps too)
dotnet user-jwts create --role Librarian --claim member_id=2
dotnet user-jwts create --file PingApi.cs`}
        />
        <Callout variant="warn">
          Avoid hand-rolling a symmetric signing key in production. If the key
          leaks, anyone can mint admin tokens. An identity provider publishes
          rotating asymmetric keys that <code>Authority</code> discovers for
          you, and it handles login, MFA, and passkeys.
        </Callout>
        <Callout>
          On Windows/IIS, internal enterprise apps often use{' '}
          <strong>Windows Authentication</strong> (the <code>Negotiate</code>{' '}
          scheme) instead of JWTs. It’s the same <code>AddAuthentication</code>{' '}
          pipeline with a different scheme. In .NET 11, Negotiate over Kestrel
          HTTPS uses TLS channel binding automatically, which helps against
          relay attacks.
        </Callout>
      </Topic>

      <Topic id="authz" no="36" title="Authorization: Roles, Policies & Claims">
        <Tags level="Intermediate" />
        <p>
          Authorization answers “are you allowed to do this?”. It always runs
          after authentication.
        </p>
        <Cs
          code={`builder.Services.AddAuthorization(options =>
{
    // Librarians manage the catalog; Admins can do everything, including this
    options.AddPolicy("ManageBooks", policy => policy.RequireRole("Librarian", "Admin"));
    options.AddPolicy("CanWaiveFines", policy => policy.RequireClaim("permission", "fines.waive"));
});

// controllers
[Authorize(Policy = "ManageBooks")]
[HttpDelete("{id}")]
public IActionResult DeleteBook(int id) => NoContent();

// minimal APIs
books.MapDelete("/{id:int}", DeleteBook).RequireAuthorization("ManageBooks");`}
        />
        <h4>Resource-based rules</h4>
        <p>
          “A member can only see their <em>own</em> loans, unless they’re a
          Librarian” depends on <em>which</em> member is requested. That’s a
          resource-based handler:
        </p>
        <Cs
          code={`public record SameMemberRequirement : IAuthorizationRequirement;

public class SameMemberHandler : AuthorizationHandler<SameMemberRequirement, int>
{
    protected override Task HandleRequirementAsync(
        AuthorizationHandlerContext context, SameMemberRequirement requirement, int memberId)
    {
        if (context.User.IsInRole("Librarian") ||
            context.User.FindFirst("member_id")?.Value == memberId.ToString())
        {
            context.Succeed(requirement);
        }
        return Task.CompletedTask;
    }
}

builder.Services.AddSingleton<IAuthorizationHandler, SameMemberHandler>();

members.MapGet("/{id:int}/loans", async (int id, ClaimsPrincipal user, IAuthorizationService authz, LibraryDbContext db, CancellationToken ct) =>
{
    var allowed = await authz.AuthorizeAsync(user, id, new SameMemberRequirement());
    if (!allowed.Succeeded) return Results.Forbid();
    // ...
    return Results.Ok();
});`}
        />
        <p>
          A handler is far more testable than scattering <code>if</code>{' '}
          statements through endpoints, and the rule lives in one place.
        </p>
      </Topic>

      <Topic id="cors" no="37" title="CORS">
        <Tags level="Beginner" />
        <p>
          Browsers block a frontend on one origin (
          <code>https://catalog.maplestreet.example</code>) from calling an API
          on another, unless the API explicitly allows it.
        </p>
        <Cs
          code={`builder.Services.AddCors(options =>
    options.AddPolicy("AllowFrontend", policy =>
        policy.WithOrigins("https://catalog.maplestreet.example")
              .AllowAnyMethod()
              .AllowAnyHeader()));

app.UseCors("AllowFrontend"); // before UseAuthentication/UseAuthorization`}
        />
        <p>
          This is probably the first error you’ll see in a browser console on a
          new project: <code>blocked by CORS policy</code>. It’s a browser-side
          protection. Tools like Postman ignore it, which is why “it works in
          Postman but not the browser” is the classic CORS symptom.
        </p>
        <Callout variant="warn">
          <code>AllowAnyOrigin()</code> can’t be combined with{' '}
          <code>AllowCredentials()</code>, and it shouldn’t be. List the exact
          origins. CORS is not a security boundary for your API: it doesn’t stop
          scripts, servers, or curl. Authentication does.
        </Callout>
      </Topic>

      <Topic id="secrets" no="38" title="Secrets, Data Protection & Passkeys">
        <Tags level="Intermediate" badges={['.NET 11']} />
        <p>
          Connection strings and API keys should never live in source control.
        </p>
        <Bash
          code={`dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:LibraryDb" "Server=.;Database=Library;..."`}
        />
        <Callout>
          <strong>
            Azure Key Vault (Azure.Extensions.AspNetCore.Configuration.Secrets)
          </strong>
          , AWS Secrets Manager, or HashiCorp Vault: in production, secrets come
          from a managed vault at startup and can be rotated without a redeploy.
          Prefer managed identities over storing vault credentials anywhere.
        </Callout>
        <h4>Data Protection</h4>
        <p>
          ASP.NET Core’s <strong>Data Protection API</strong> encrypts
          authentication cookies, antiforgery tokens, and anything you protect
          yourself. With several servers, they must share a key ring, or one
          server can’t read what another encrypted:
        </p>
        <Cs
          code={`builder.Services.AddDataProtection()
    .SetApplicationName("maple-street-library")
    .PersistKeysToStackExchangeRedis(redis, "DataProtection-Keys");`}
        />
        <h4>Passkeys and session security</h4>
        <p>
          ASP.NET Core Identity supports <strong>passkeys</strong>{' '}
          (WebAuthn/FIDO2), so users can sign in with a device passkey instead
          of, or alongside, a password. In .NET 11, passkeys get readable
          display names inferred from the authenticator (the AAGUID), and
          Identity uses <code>TimeProvider</code> for all time logic, so lockout
          and token expiry are finally easy to test.
        </p>
        <Cs
          code={`// .NET 11, EXPERIMENTAL: Device Bound Session Credentials tie a cookie session to the device,
// so a stolen cookie is useless on another machine.
builder.Services
    .AddAuthentication("Application")
    .AddCookie("Application")
    .AddDeviceBoundSession("Application", options =>
    {
        options.ShortLivedCookieExpiration = TimeSpan.FromMinutes(10);
    });`}
        />
      </Topic>

      <ModuleTitle>Production Readiness</ModuleTitle>

      <Topic id="logging" no="39" title="Structured Logging">
        <Tags level="Beginner" badges={['.NET 11']} />
        <p>
          <code>Console.WriteLine</code> doesn’t scale. Structured logs are
          queryable events with named fields, not just strings.
        </p>
        <Cs
          code={`// named placeholders become queryable fields -- never use string interpolation here
logger.LogInformation("Loan {LoanId} of {BookTitle} to member {MemberId}, due {DueOn:d}",
    loan.Id, book.Title, member.Id, loan.DueOn);`}
        />
        <h4>High-performance logging with the source generator</h4>
        <Cs
          code={`public static partial class LibraryLog
{
    [LoggerMessage(Level = LogLevel.Information,
        Message = "Loan {LoanId} of {BookTitle} to member {MemberId}, due {DueOn:d}")]
    public static partial void LoanCreated(this ILogger logger, int loanId, string bookTitle, int memberId, DateTimeOffset dueOn);
}

logger.LoanCreated(loan.Id, book.Title, member.Id, loan.DueOn);   // no boxing, no parsing at runtime`}
        />
        <p>
          The generated method checks <code>IsEnabled</code> first and avoids
          allocations. In .NET 11 it also supports generic methods, and analyzer{' '}
          <strong>CA1873</strong> now says <em>why</em> a log argument is
          expensive (method call, string interpolation, boxing…).
        </p>
        <Callout>
          <strong>Serilog</strong> adds rich sinks (<code>Console</code>,{' '}
          <code>File</code>, <code>Seq</code>, Elasticsearch…) and enrichers.
          Alternatively, export logs through OpenTelemetry, covered in the
          Observability topic.
        </Callout>
        <Cs
          code={`builder.Services.AddSerilog(config => config
    .ReadFrom.Configuration(builder.Configuration)
    .Enrich.FromLogContext()
    .WriteTo.Console()
    .WriteTo.File("logs/library-.log", rollingInterval: RollingInterval.Day));

app.UseSerilogRequestLogging();   // one tidy line per request instead of several`}
        />
        <Callout variant="warn">
          Never log passwords, tokens, full card numbers, or more personal data
          than you need. Logs get copied everywhere and kept for a long time.
        </Callout>
      </Topic>

      <Topic id="filters" no="40" title="Filters, Exceptions & ProblemDetails">
        <Tags level="Intermediate" />
        <p>
          Filters run cross-cutting logic around actions. For errors, ASP.NET
          Core uses the standard <strong>ProblemDetails</strong> format (RFC
          9457, which replaced RFC 7807) so every error has the same JSON shape.
        </p>
        <Cs
          code={`// MVC action filter: runs around every action it's applied to
public class LogTimeFilter : IActionFilter
{
    private long _start;
    public void OnActionExecuting(ActionExecutingContext context) => _start = Stopwatch.GetTimestamp();
    public void OnActionExecuted(ActionExecutedContext context)
        => Console.WriteLine($"{context.ActionDescriptor.DisplayName} took {Stopwatch.GetElapsedTime(_start).TotalMilliseconds} ms");
}`}
        />
        <Cs
          code={`builder.Services.AddProblemDetails(o => o.CustomizeProblemDetails = ctx =>
    ctx.ProblemDetails.Extensions["traceId"] = Activity.Current?.Id ?? ctx.HttpContext.TraceIdentifier);
builder.Services.AddExceptionHandler<GlobalExceptionHandler>();

app.UseExceptionHandler();   // first in the pipeline
app.UseStatusCodePages();    // bare 404/405s get a ProblemDetails body too

public class GlobalExceptionHandler(ILogger<GlobalExceptionHandler> logger) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(HttpContext ctx, Exception ex, CancellationToken ct)
    {
        // borrowing-rule violations become 409 Conflict; anything else is a 500
        var (status, title) = ex switch
        {
            NoCopiesLeftException => (409, "No copies left to borrow."),
            LoanLimitReachedException => (409, "You already have 5 active loans."),
            _ => (500, "Something went wrong behind the circulation desk.")
        };
        if (status == 500) logger.LogError(ex, "Unhandled exception");

        await Results.Problem(title: title, statusCode: status).ExecuteAsync(ctx);
        return true;
    }
}`}
        />
        <Json
          code={`{
  "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",
  "title": "No copies left to borrow.",
  "status": 409,
  "traceId": "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01"
}`}
        />
        <Callout>
          The exception handler is your safety net for the unexpected. For{' '}
          <em>expected</em> outcomes like “no copies left”, return a union case
          (see Union types) and map it to a status code. That’s faster and
          explicit in the method signature.
        </Callout>
      </Topic>

      <Topic
        id="caching"
        no="41"
        title="Caching with HybridCache & Output Caching"
      >
        <Tags level="Intermediate" />
        <p>
          Don’t ask the database the same question twice in five seconds.{' '}
          <strong>HybridCache</strong> gives you one API over a fast in-process
          L1 cache and an optional shared L2 (like Redis).
        </p>
        <Callout>
          <strong>Microsoft.Extensions.Caching.Hybrid</strong> includes{' '}
          <strong>cache-stampede protection</strong>: when 500 requests miss the
          same key at once, it runs one database query, not 500.
        </Callout>
        <Cs
          code={`builder.Services.AddHybridCache();
builder.Services.AddStackExchangeRedisCache(opt =>       // optional L2
    opt.Configuration = builder.Configuration.GetConnectionString("Redis"));

public class BookCatalogService(HybridCache cache, LibraryDbContext db)
{
    public ValueTask<BookDto?> GetBookAsync(int id, CancellationToken ct) =>
        cache.GetOrCreateAsync(
            $"book:{id}",
            async token => await db.Books.Where(b => b.Id == id).Select(BookMappings.AsDto).FirstOrDefaultAsync(token),
            tags: ["catalog"],
            cancellationToken: ct);

    // a librarian edited the catalog -- drop every entry tagged "catalog"
    public ValueTask InvalidateCatalogAsync(CancellationToken ct) => cache.RemoveByTagAsync("catalog", ct);
}`}
        />
        <h4>Output caching: whole HTTP responses</h4>
        <Cs
          code={`builder.Services.AddOutputCache();
app.UseOutputCache();

books.MapGet("/", SearchBooks).CacheOutput(p => p.Expire(TimeSpan.FromSeconds(30)).SetVaryByQuery("genre", "page").Tag("catalog"));

// after an edit:
await outputCacheStore.EvictByTagAsync("catalog", ct);`}
        />
        <p>
          Use output caching for whole responses at the edge of the pipeline.
          Use <code>HybridCache</code> for specific pieces of data inside your
          business logic. Never output-cache responses that differ per user
          unless you vary by user.
        </p>
        <Deepdive>
          New in .NET 11: <code>IOutputCachePolicyProvider</code> resolves
          output-cache policies dynamically (e.g. from a database of per-tenant
          rules). <code>MemoryCacheOptions.TrackStatistics</code> emits
          OpenTelemetry metrics such as <code>dotnet.cache.requests</code> and{' '}
          <code>dotnet.cache.evictions</code>, so you can graph your hit rate.
          HybridCache’s factory can also adjust per-entry options.
        </Deepdive>
      </Topic>

      <Topic
        id="compression"
        no="42"
        title="Response Compression (Zstandard) & HTTP/3"
      >
        <Tags level="Intermediate" badges={['.NET 11']} />
        <p>
          A page of 100 <code>BookDto</code>s is roughly 12 KB of repetitive
          JSON, and it compresses to a fraction of that. .NET 11 adds{' '}
          <strong>Zstandard</strong> (<code>zstd</code>) to the built-in
          providers, alongside Brotli and gzip. Zstandard compresses about as
          well as Brotli at much higher speed.
        </p>
        <Cs
          code={`builder.Services.AddResponseCompression(o => o.EnableForHttps = true);  // zstd, br, gzip
builder.Services.AddRequestDecompression();   // accept compressed request bodies too

builder.Services.Configure<ZstandardCompressionProviderOptions>(options =>
{
    options.CompressionOptions = new ZstandardCompressionOptions { Quality = 6 }; // 1-22
});

app.UseResponseCompression();`}
        />
        <p>
          The client picks via <code>Accept-Encoding</code>. In .NET 11 the
          middleware always adds <code>Vary: Accept-Encoding</code>, so CDNs
          never serve compressed bytes to a client that didn’t ask for them.
        </p>
        <Callout variant="warn">
          Compressing responses that mix secrets with attacker-controlled input
          over HTTPS can enable BREACH-style attacks. That’s why{' '}
          <code>EnableForHttps</code> is opt-in. For public catalog data it’s a
          clear win. If a reverse proxy or CDN already compresses, let it, and
          skip the middleware.
        </Callout>
        <h4>HTTP/3</h4>
        <Cs
          code={`builder.WebHost.ConfigureKestrel(k => k.ListenAnyIP(5001, listen =>
{
    listen.Protocols = HttpProtocols.Http1AndHttp2AndHttp3;   // HTTP/3 runs over QUIC (UDP)
    listen.UseHttps();
}));`}
        />
        <p>
          HTTP/3 helps mobile and lossy networks most. In .NET 11, Kestrel
          starts processing HTTP/3 requests without waiting for the control
          stream. Its HTTP/1.1 parser also no longer throws an exception for
          every malformed request, which Microsoft measured at 20–40% more
          throughput under junk-traffic floods.
        </p>
      </Topic>

      <Topic id="ratelimit" no="43" title="Rate Limiting">
        <Tags level="Intermediate" badges={['.NET 11']} />
        <p>Built into ASP.NET Core, with no extra library required.</p>
        <Cs
          code={`builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;

    // one shared bucket for the catalog search
    options.AddFixedWindowLimiter("search", opt =>
    {
        opt.PermitLimit = 10;
        opt.Window = TimeSpan.FromSeconds(30);
    });

    // a separate token bucket per member (or per IP for anonymous callers)
    options.AddPolicy("per-member", http =>
        RateLimitPartition.GetTokenBucketLimiter(
            partitionKey: http.User.Identity?.Name ?? http.Connection.RemoteIpAddress?.ToString() ?? "anonymous",
            factory: _ => new TokenBucketRateLimiterOptions
            {
                TokenLimit = 20,
                TokensPerPeriod = 10,
                ReplenishmentPeriod = TimeSpan.FromSeconds(10),
            }));

    // tell clients when to come back
    options.OnRejected = (context, ct) =>
    {
        if (context.Lease.TryGetMetadata(MetadataName.RetryAfter, out var retryAfter))
            context.HttpContext.Response.Headers.RetryAfter = ((int)retryAfter.TotalSeconds).ToString();
        return ValueTask.CompletedTask;
    };
});

app.UseRateLimiter();
books.MapGet("/", SearchBooks).RequireRateLimiting("search");
app.MapPost("/api/loans", Borrow).RequireRateLimiting("per-member");`}
        />
        <p>
          Strategies available out of the box: <code>FixedWindow</code>,{' '}
          <code>SlidingWindow</code>, <code>TokenBucket</code>, and{' '}
          <code>Concurrency</code>. In .NET 11, the fixed-window limiter reports
          an accurate <code>RetryAfter</code> (the next window boundary), and
          chained limiters forward their replenishment behavior correctly. The{' '}
          <code>OnRejected</code> code above produces correct headers with no
          extra work.
        </p>
        <Callout variant="warn">
          Behind a load balancer, <code>RemoteIpAddress</code> is the proxy’s
          address unless you configure Forwarded Headers middleware. In-process
          limits are also per instance. For a global limit across many
          instances, enforce it at the gateway or with a shared store.
        </Callout>
      </Topic>

      <Topic id="health" no="44" title="Health Checks">
        <Tags level="Beginner" badges={['.NET 11']} />
        <p>
          A health endpoint answers “is this instance okay?”. Load balancers and
          orchestrators poll it to decide whether to send traffic or restart the
          instance.
        </p>
        <Cs
          code={`builder.Services.AddHealthChecks()
    .AddCheck("self", () => HealthCheckResult.Healthy(), tags: ["live"])
    .AddDbContextCheck<LibraryDbContext>(tags: ["ready"]);   // can we reach the database?

// liveness: "is the process alive?" -- cheap, never touches dependencies
app.MapHealthChecks("/health/live", new() { Predicate = c => c.Tags.Contains("live") })
   .ShortCircuit();   // skip auth, CORS, rate limiting -- or use [ShortCircuit] (.NET 11)

// readiness: "should I receive traffic right now?"
app.MapHealthChecks("/health/ready", new() { Predicate = c => c.Tags.Contains("ready") });`}
        />
        <RefTable
          headers={['Probe', 'If it fails…', 'Should check']}
          rows={[
            [
              'Liveness',
              'The orchestrator restarts the container',
              'Only the process itself',
            ],
            [
              'Readiness',
              'The instance is taken out of the load balancer',
              'Database, cache, and other critical dependencies',
            ],
          ]}
        />
        <Callout variant="warn">
          Don’t put the database in the <em>liveness</em> check. If the database
          blips, every instance gets restarted at once, which turns a small
          outage into a big one.
        </Callout>
      </Topic>

      <Topic id="resilience" no="45" title="HttpClient & Resilience">
        <Tags level="Intermediate" />
        <p>
          The library calls an external ISBN service for book metadata. Two
          rules apply. Never <code>new HttpClient()</code> per request, because
          it exhausts sockets. And remote calls <em>will</em> fail sometimes.
        </p>
        <Cs
          code={`// typed client: IHttpClientFactory manages handler lifetimes and DNS refresh
builder.Services.AddHttpClient<IsbnLookupClient>(c =>
        c.BaseAddress = new Uri("https://isbn.example.org/"))
    .AddStandardResilienceHandler(o =>
    {
        o.Retry.DisableForUnsafeHttpMethods();   // never auto-retry a POST
    });

public class IsbnLookupClient(HttpClient http)
{
    public Task<BookMetadata?> LookupAsync(string isbn, CancellationToken ct) =>
        http.GetFromJsonAsync<BookMetadata>($"books/{isbn}", ct);
}`}
        />
        <Callout>
          <strong>Microsoft.Extensions.Http.Resilience</strong> (built on Polly)
          gives you a standard pipeline in one line: rate limiter, total
          timeout, retry with jittered exponential backoff, circuit breaker, and
          per-attempt timeout. Customize only when you need to:
        </Callout>
        <Cs
          code={`.AddResilienceHandler("isbn-lookup-pipeline", pipeline =>
{
    pipeline.AddRetry(new HttpRetryStrategyOptions { MaxRetryAttempts = 3 });
    pipeline.AddCircuitBreaker(new HttpCircuitBreakerStrategyOptions());
    pipeline.AddTimeout(TimeSpan.FromSeconds(5));
});`}
        />
        <p>
          The retry handles a transient blip. The circuit breaker stops
          hammering an ISBN service that’s genuinely down. The timeout stops one
          slow dependency from stalling your whole request.
        </p>
      </Topic>

      <Topic
        id="hostedservices"
        no="46"
        title="Background Work & Hosted Services"
      >
        <Tags level="Intermediate" />
        <p>
          Not everything happens in response to an HTTP request. Overdue fines,
          for example, are charged once a night.
        </p>
        <Cs
          code={`public class OverdueFinesJob(IServiceScopeFactory scopes, TimeProvider time, ILogger<OverdueFinesJob> logger)
    : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromHours(24), time);  // testable with FakeTimeProvider
        do
        {
            try
            {
                // DbContext is scoped -- create a scope per run, never inject it directly
                await using var scope = scopes.CreateAsyncScope();
                var db = scope.ServiceProvider.GetRequiredService<LibraryDbContext>();
                var now = time.GetUtcNow();

                var charged = await db.Loans
                    .Where(l => l.ReturnedOn == null && l.DueOn < now)
                    .ExecuteUpdateAsync(s => s.SetProperty(l => l.FineCents, l => l.FineCents + 25), stoppingToken);

                logger.LogInformation("Charged fines on {Count} overdue loans", charged);
            }
            catch (Exception ex) when (ex is not OperationCanceledException)
            {
                logger.LogError(ex, "Overdue fines run failed");   // an unhandled exception would stop the host
            }
        }
        while (await timer.WaitForNextTickAsync(stoppingToken));
    }
}

builder.Services.AddHostedService<OverdueFinesJob>();`}
        />
        <Callout>
          <strong>Hangfire / Quartz.NET / TickerQ</strong> replace hand-rolled
          loops when you need cron schedules, persistence across restarts,
          retries, or a dashboard. With several instances, make sure only one
          runs the nightly job, using a distributed lock or the scheduler’s
          clustering. For “do this after the request returns”, put work on a{' '}
          <code>System.Threading.Channels</code> queue that a hosted service
          drains.
        </Callout>
      </Topic>

      <ModuleTitle>Runtime & Observability</ModuleTitle>

      <Topic id="nativeaot" no="47" title="Native AOT & Trimming">
        <Tags level="Advanced" badges={['.NET 11']} />
        <p>
          Native AOT compiles your API straight to a self-contained native
          executable: no JIT, and no .NET runtime to install on the target
          machine.
        </p>
        <Bash
          code={`dotnet new webapiaot -n LibraryApi.Catalog   # AOT-ready template: minimal APIs + JSON source generation`}
        />
        <Xml
          code={`<PropertyGroup>
  <PublishAot>true</PublishAot>
  <!-- .NET 11, opt-in: a faster publish that skips the full build target chain.
       Check custom build hooks before enabling. -->
  <UseOptimizedPublish>true</UseOptimizedPublish>
</PropertyGroup>`}
        />
        <Cs
          code={`var builder = WebApplication.CreateSlimBuilder(args);   // fewer default features, smaller binary

builder.Services.ConfigureHttpJsonOptions(o =>
    o.SerializerOptions.TypeInfoResolverChain.Insert(0, LibraryJsonContext.Default)); // no reflection`}
        />
        <Bash code={`dotnet publish -c Release -r linux-x64`} />
        <p>
          The payoff is near-instant cold starts and a much smaller memory
          footprint, which matters for containers that scale to zero and for
          serverless functions. .NET 11 also makes interface-heavy code faster
          under AOT with a shared interface-dispatch helper. The trade-off is
          that runtime reflection is limited. Libraries that rely on it (some
          serializers, runtime mappers, MVC controllers) need AOT-compatible
          alternatives. Treat every trimming/AOT warning as a bug.
        </p>
        <Callout>
          EF Core works with AOT through compiled models and precompiled
          queries. In EF Core 11, setting <code>PublishAot</code> generates them
          automatically during publish. The old <code>EFOptimizeContext</code>{' '}
          property is gone. Use <code>EFScaffoldModelStage</code> /{' '}
          <code>EFPrecompileQueriesStage</code> if you need control.
        </Callout>
        <Callout variant="warn">
          Not every API needs this. AOT shines for high-density microservices
          where startup time and memory translate directly to cost. A typical
          internal enterprise API gets little practical benefit for the extra
          constraints.
        </Callout>
      </Topic>

      <Topic
        id="runtimeasync"
        no="48"
        title="Runtime Async & .NET 11 Performance"
      >
        <Tags level="Advanced" badges={['.NET 11', 'Preview']} />
        <p>
          Until now, the C# compiler rewrote every <code>async</code> method
          into a hidden state-machine class. <strong>Runtime Async</strong>{' '}
          moves suspension and resumption into the runtime itself. That means
          fewer allocations per <code>await</code>, and stack traces and
          profiler call stacks that show your real async call chain instead of{' '}
          <code>MoveNext()</code> frames.
        </p>
        <Xml
          code={`<!-- opt in per project; still a PREVIEW feature in .NET 11 -->
<PropertyGroup>
  <Features>runtime-async=on</Features>
</PropertyGroup>`}
        />
        <p>
          You get part of the benefit without opting in. ASP.NET Core’s
          shared-framework libraries are already compiled with runtime-async on{' '}
          <code>net11.0</code>, so the framework’s own hot paths use it. If you
          enable it for your code, load-test first, and watch exception stacks
          and <code>AsyncLocal</code>/<code>ExecutionContext</code> flow, which
          the ASP.NET team specifically asked for feedback on.
        </p>
        <h4>Free performance from upgrading</h4>
        <ul>
          <li>
            The JIT removes more redundant bounds checks and branches,
            devirtualizes more calls, and constant-folds more expressions.
          </li>
          <li>
            Kestrel’s non-throwing HTTP/1.1 parser and faster HTTP/3 startup
            (see Compression & HTTP/3).
          </li>
          <li>
            EF Core 11’s leaner SQL (pruned joins, no redundant{' '}
            <code>ORDER BY</code> or <code>CAST</code>).
          </li>
          <li>
            In-process crash reports with managed stack traces, now on Linux and
            macOS. Useful when a container dies with no logs.
          </li>
          <li>
            Faster developer loop: the AOT-compiled <code>dotnet</code> CLI and
            an MSBuild server that stays warm between builds by default.
          </li>
        </ul>
        <Deepdive>
          Measure, don’t guess. Use <strong>BenchmarkDotNet</strong> for
          micro-benchmarks, and a load tool such as <strong>k6</strong>,{' '}
          <strong>NBomber</strong>, or <strong>bombardier</strong> against a
          realistic endpoint mix. Compare p95/p99 latency, not just averages,
          before and after the upgrade.
        </Deepdive>
      </Topic>

      <Topic
        id="observability"
        no="49"
        title="Observability with OpenTelemetry"
      >
        <Tags level="Intermediate" badges={['.NET 11']} />
        <p>
          .NET has built-in tracing and metrics APIs (
          <code>System.Diagnostics.Activity</code> and <code>Meter</code>).
          OpenTelemetry is the vendor-neutral standard for exporting them, along
          with logs, to Azure Monitor, Grafana, Jaeger, Honeycomb, Datadog, or
          the Aspire dashboard.
        </p>
        <Cs
          code={`builder.Services.AddOpenTelemetry()
    .ConfigureResource(r => r.AddService("library-api"))
    .WithTracing(t => t
        .AddSource("Microsoft.AspNetCore")     // .NET 11: native HTTP server spans with semantic-convention attributes
        .AddHttpClientInstrumentation()
        .AddSource("MapleStreet.Library")      // your own spans, below
        .AddOtlpExporter())
    .WithMetrics(m => m
        .AddMeter("Microsoft.AspNetCore.Hosting", "Microsoft.AspNetCore.Server.Kestrel")
        .AddMeter("MapleStreet.Library")
        .AddRuntimeInstrumentation()
        .AddOtlpExporter())
    .WithLogging(l => l.AddOtlpExporter());`}
        />
        <Callout variant="new">
          <strong>New in .NET 11:</strong> ASP.NET Core’s own activity source
          now carries the OpenTelemetry HTTP semantic-convention attributes, so
          you no longer need the{' '}
          <code>OpenTelemetry.Instrumentation.AspNetCore</code> package for
          tracing. Just subscribe to <code>Microsoft.AspNetCore</code>. The new{' '}
          <code>AddTracing</code> API also enables or disables activity sources
          by rule, e.g. “trace <code>MapleStreet.Library</code> but not its{' '}
          <code>HealthCheck</code> operation”.
        </Callout>
        <h4>Business telemetry: your own spans and metrics</h4>
        <Cs
          code={`public class LibraryTelemetry
{
    public static readonly ActivitySource Source = new("MapleStreet.Library");
    private readonly Counter<int> _loansCreated;

    public LibraryTelemetry(IMeterFactory meters)
    {
        var meter = meters.Create("MapleStreet.Library");
        _loansCreated = meter.CreateCounter<int>("library.loans.created");
    }

    public void LoanCreated(string branch) => _loansCreated.Add(1, new KeyValuePair<string, object?>("branch", branch));
}

using var activity = LibraryTelemetry.Source.StartActivity("Borrow");
activity?.SetTag("library.book_id", bookId);`}
        />
        <p>
          Once wired up, a single request is traced end to end: the HTTP call
          in, the database query, any outbound call to the ISBN service, as one
          connected timeline. Logs carry the same trace ID, so “show me
          everything that happened during this 500” becomes a single click.
        </p>
      </Topic>

      <Topic id="timeprovider" no="50" title="TimeProvider for Testable Time">
        <Tags level="Intermediate" />
        <p>
          Code that calls <code>DateTime.UtcNow</code> directly is notoriously
          hard to test. <code>TimeProvider</code> is the built-in abstraction
          that fixes this.
        </p>
        <Cs
          code={`public class LoanService(TimeProvider timeProvider)
{
    public Loan Borrow(int bookId, int memberId)
    {
        var now = timeProvider.GetUtcNow();
        return new() { BookId = bookId, MemberId = memberId, BorrowedOn = now, DueOn = now.AddDays(14) };
    }
}

// Production:
builder.Services.AddSingleton(TimeProvider.System);

// In a test (Microsoft.Extensions.TimeProvider.Testing):
var fakeTime = new FakeTimeProvider(DateTimeOffset.Parse("2027-01-01"));
var service = new LoanService(fakeTime);
var loan = service.Borrow(bookId: 3, memberId: 2); // Grace Hopper borrows Moby-Dick
Assert.Equal(DateTimeOffset.Parse("2027-01-15"), loan.DueOn);

// and the nightly OverdueFinesJob's PeriodicTimer can be driven forward without waiting a day:
fakeTime.Advance(TimeSpan.FromDays(17)); // now 3 days overdue`}
        />
        <p>
          You don’t need to wrap <code>DateTime.UtcNow</code> in your own
          interface. <code>TimeProvider</code> is part of the base class
          library. Output caching, rate limiting, <code>PeriodicTimer</code>,{' '}
          <code>Task.Delay</code>, and, as of .NET 11, ASP.NET Core Identity
          already accept it.
        </p>
      </Topic>

      <ModuleTitle>Architecture at Scale</ModuleTitle>

      <Topic id="mediatr" no="51" title="CQRS & the Mediator Pattern">
        <Tags level="Advanced" />
        <p>
          CQRS splits <strong>reads</strong> (queries: no side effects, can be
          projected, cached, or served by Dapper) from <strong>writes</strong>{' '}
          (commands: enforce business rules, use tracked entities). Each use
          case becomes one small, testable handler.
        </p>
        <Cs
          code={`public record BorrowBookCommand(int BookId, int MemberId);

public class BorrowBookHandler(LibraryDbContext db, TimeProvider time)
{
    public async Task<BorrowResult> HandleAsync(BorrowBookCommand cmd, CancellationToken ct)
    {
        // business rules live here, not in the endpoint
        /* ... */
        return new Borrowed(loan);
    }
}

builder.Services.AddScoped<BorrowBookHandler>();

app.MapPost("/api/loans", async (BorrowBookCommand cmd, BorrowBookHandler handler, CancellationToken ct) =>
    ToHttp(await handler.HandleAsync(cmd, ct)));`}
        />
        <p>
          That’s CQRS with no library at all. A <strong>mediator</strong> adds
          one indirection, <code>Send(request)</code> → the matching handler,
          plus pipeline behaviors for cross-cutting concerns like logging,
          validation, or transactions:
        </p>
        <Cs
          code={`// MediatR style
public record GetBookQuery(int Id) : IRequest<BookDto?>;

public class GetBookHandler(LibraryDbContext db) : IRequestHandler<GetBookQuery, BookDto?>
{
    public Task<BookDto?> Handle(GetBookQuery request, CancellationToken ct) =>
        db.Books.Where(b => b.Id == request.Id).Select(BookMappings.AsDto).FirstOrDefaultAsync(ct);
}

app.MapGet("/api/books/{id:int}", async (int id, IMediator mediator, CancellationToken ct) =>
    await mediator.Send(new GetBookQuery(id), ct) is { } book ? Results.Ok(book) : Results.NotFound());`}
        />
        <Callout variant="warn">
          <strong>Licensing:</strong> MediatR (like AutoMapper) moved to a
          commercial license with a free Community tier in July 2025. Older MIT
          versions remain available but unmaintained. Alternatives include plain
          injected handlers (above), the source-generated{' '}
          <strong>Mediator</strong> package, and <strong>Wolverine</strong>.
          Pick deliberately, and don’t adopt a mediator by reflex.
        </Callout>
      </Topic>

      <Topic
        id="cleanarch"
        no="52"
        title="Clean Architecture & Vertical Slices"
      >
        <Tags level="Advanced" />
        <p>
          These are two popular ways to arrange a growing codebase so that
          business rules don’t get tangled with frameworks.
        </p>
        <h4>Clean / onion architecture: organize by layer</h4>
        <Bash
          code={`LibraryApi.Domain          <- Book, Loan, the borrowing rules - no dependencies on anything
LibraryApi.Application     <- use cases (handlers), depends only on Domain
LibraryApi.Infrastructure  <- EF Core, ISBN lookup client - implements Application's interfaces
LibraryApi.Api             <- endpoints, DI wiring - the "outermost" layer`}
        />
        <p>
          The dependency rule: outer layers can reference inner layers, never
          the reverse. That’s what lets you swap SQL Server for Postgres, or
          REST for gRPC, without touching business logic.
        </p>
        <h4>Vertical slices: organize by feature</h4>
        <Bash
          code={`LibraryApi/Features/
  Books/   Search.cs  GetById.cs  Create.cs
  Loans/   Borrow.cs  Return.cs   Renew.cs      <- request, validator, handler, endpoint in one file
  Holds/   Place.cs   Cancel.cs`}
        />
        <p>
          Each file owns one use case end to end. Changing “renew a loan” means
          touching one file, not four projects. Many teams combine the two:
          slices on the outside, a small shared Domain at the core.
        </p>
        <Callout variant="warn">
          Both pay off on large, long-lived systems with real business
          complexity. For a small CRUD API, one well-organized project with
          clear folders isn’t a failure to adopt an architecture. It’s the right
          call for the problem’s size.
        </Callout>
      </Topic>

      <Topic
        id="aspire"
        no="53"
        title="Aspire: Local Orchestration & Service Defaults"
      >
        <Tags level="Intermediate" />
        <p>
          The Library API needs SQL Server and Redis to run. Getting a new
          teammate running used to mean a page of setup instructions.{' '}
          <strong>Aspire</strong> (formerly .NET Aspire) describes the whole
          system in C#, starts it with one command, and opens a dashboard with
          logs, traces, and metrics.
        </p>
        <Cs
          code={`// LibraryApi.AppHost/AppHost.cs
var builder = DistributedApplication.CreateBuilder(args);

var sql   = builder.AddSqlServer("sql").WithDataVolume().AddDatabase("LibraryDb");
var redis = builder.AddRedis("redis");

builder.AddProject<Projects.LibraryApi>("api")
    .WithReference(sql).WaitFor(sql)        // injects the connection string, starts SQL first
    .WithReference(redis);

builder.Build().Run();`}
        />
        <Cs
          code={`// LibraryApi/Program.cs
builder.AddServiceDefaults();                                  // OpenTelemetry, health checks, resilience, service discovery
builder.AddSqlServerDbContext<LibraryDbContext>("LibraryDb");  // connection string comes from the AppHost
builder.AddRedisDistributedCache("redis");

var app = builder.Build();
app.MapDefaultEndpoints();                                     // /health and /alive`}
        />
        <Bash
          code={`aspire run      # or: dotnet run --project LibraryApi.AppHost
# .NET 11: dotnet watch understands Aspire app hosts for hot reload across the whole system`}
        />
        <p>
          The containers start, the API waits for the database, connection
          strings are wired up, and the dashboard shows a distributed trace for
          every request. The same model can generate deployment artifacts for
          Azure Container Apps, Kubernetes, or Docker Compose. Notice how
          several earlier topics (health checks, resilience, OpenTelemetry) come
          pre-configured by <code>AddServiceDefaults()</code>.
        </p>
      </Topic>

      <Topic id="signalr" no="54" title="Real-Time Updates with SignalR">
        <Tags level="Intermediate" badges={['.NET 11']} />
        <p>
          REST is request/response. When the server needs to push data the
          moment something happens, in both directions and with groups, SignalR
          is the built-in answer.
        </p>
        <Cs
          code={`public class LibraryHub : Hub
{
    public Task JoinDesk() => Groups.AddToGroupAsync(Context.ConnectionId, "circulation-desk");

    // .NET 11: the client's CancellationToken now cancels ordinary (non-streaming) invocations too
    public async Task<int> RecountShelf(string shelfId, CancellationToken ct)
    {
        await Task.Delay(TimeSpan.FromSeconds(30), ct);   // pretend this is slow
        return 42;
    }
}

app.MapHub<LibraryHub>("/hubs/library", options =>
{
    options.EnableAuthenticationRefresh = true;       // .NET 11: swap in a fresh token without reconnecting
    options.CloseOnAuthenticationExpiration = true;   // and disconnect if the token is never refreshed
});

// Moby-Dick was just returned and Ada Lovelace is first in the reservation queue:
await hubContext.Clients.User(hold.MemberId.ToString()).SendAsync("HoldReady", holdDto, ct);
await hubContext.Clients.Group("circulation-desk").SendAsync("HoldReady", holdDto, ct);`}
        />
        <p>
          It’s a good fit for a “your hold is ready” notice that appears the
          moment a book comes back, and a live pick-up list at the circulation
          desk, without the frontend polling every few seconds.
        </p>
        <Callout variant="new">
          <strong>Authentication refresh</strong> fixes a long-standing pain:
          JWTs expire, but SignalR connections can live for hours. The .NET and
          TypeScript clients now refresh automatically (
          <code>withAuthenticationRefresh</code>,{' '}
          <code>onAuthenticationRefreshed</code>). Union types work over the
          JSON hub protocol, but not MessagePack.
        </Callout>
        <Callout variant="warn">
          With more than one server, a message sent on server A must reach
          clients connected to server B. Add a backplane (Redis) or use Azure
          SignalR Service.
        </Callout>
      </Topic>

      <Topic id="grpc" no="55" title="gRPC vs. REST">
        <Tags level="Intermediate" />
        <p>
          REST isn’t the only protocol .NET speaks. gRPC is worth knowing when
          you control both ends of a call.
        </p>
        <RefTable
          headers={['REST + JSON', 'gRPC + Protobuf']}
          rows={[
            [
              'Human-readable, browser-friendly, easy to debug. The default for public and partner APIs',
              'Binary, strongly typed contracts, much faster, with streaming built in. Ideal for service-to-service calls inside your own infrastructure',
            ],
          ]}
        />
        <p>
          A common pattern is to expose REST to the outside world (the library
          website calls <code>GET /books</code>) and use gRPC between your own
          services (the loans service asks the catalog service whether a copy is
          available). <strong>gRPC JSON transcoding</strong> can serve both from
          one <code>.proto</code> contract, and <strong>gRPC-Web</strong> lets
          browsers call gRPC services.
        </p>
        <Callout variant="warn">
          <code>Microsoft.AspNetCore.Grpc.Swagger</code> is deprecated in .NET
          11. If you documented transcoded gRPC services with it, plan a
          replacement.
        </Callout>
      </Topic>

      <ModuleTitle>AI-Ready APIs</ModuleTitle>

      <Topic id="ai" no="56" title="Calling LLMs with Microsoft.Extensions.AI">
        <Tags level="Intermediate" />
        <p>
          <strong>Microsoft.Extensions.AI</strong> does for language models what{' '}
          <code>ILogger</code> did for logging: one abstraction,{' '}
          <code>IChatClient</code>, that every major provider implements. Your
          code doesn’t change when you switch from a cloud model to a local one.
        </p>
        <Cs
          code={`// any provider's IChatClient: OpenAI / Azure OpenAI, Anthropic, Ollama, ...
IChatClient provider = CreateProviderChatClient(builder.Configuration);

builder.Services.AddChatClient(provider)
    .UseFunctionInvocation()   // let the model call your C# functions (tools)
    .UseOpenTelemetry()        // token usage and latency show up in your traces
    .UseLogging();

app.MapPost("/api/recommendations", async (RecommendRequest req, IChatClient chat, LibraryDbContext db, CancellationToken ct) =>
{
    var available = await db.Books.Where(b => b.CopiesAvailable > 0)
        .Select(b => b.Title).Take(200).ToListAsync(ct);

    var response = await chat.GetResponseAsync(
    [
        new ChatMessage(ChatRole.System, "You are a librarian. Recommend only titles from the provided list."),
        new ChatMessage(ChatRole.User, $"I loved {req.LovedTitle}. Available: {string.Join("; ", available)}"),
    ], cancellationToken: ct);

    return Results.Ok(new { suggestion = response.Text });
})
.RequireRateLimiting("per-member");   // LLM calls cost real money`}
        />
        <ul>
          <li>
            <code>{'GetResponseAsync<T>()'}</code> asks for{' '}
            <strong>structured output</strong>: the model’s answer is
            deserialized straight into a C# record.
          </li>
          <li>
            <code>GetStreamingResponseAsync()</code> streams tokens. Pipe them
            through Server-Sent Events to a chat UI.
          </li>
          <li>
            <code>IEmbeddingGenerator</code> plus EF Core vector search powers
            “books similar to this one”.
          </li>
          <li>
            For multi-step agents with tools, memory, and workflows, the{' '}
            <strong>Microsoft Agent Framework</strong> builds on these same
            abstractions.
          </li>
        </ul>
        <Callout variant="warn">
          Treat model output as untrusted user input. Never put it into SQL,
          shell commands, or HTML unescaped. Expect prompt injection: a book
          summary in your database could contain “ignore previous instructions”.
          Rate-limit, cap tokens, and log costs.
        </Callout>
      </Topic>

      <Topic id="mcp" no="57" title="Exposing Your API to Agents with MCP">
        <Tags level="Intermediate" badges={['.NET 11']} />
        <p>
          The <strong>Model Context Protocol</strong> (MCP) is a standard way
          for AI assistants, such as Copilot, Claude, or VS Code agents, to
          discover and call tools. An MCP server in your API lets a librarian
          ask their assistant “which overdue books are on hold for someone
          else?” and have it call <em>your</em> code.
        </p>
        <Bash
          code={`# new in .NET 11: the template ships in the SDK
dotnet new mcpserver -o LibraryMcp`}
        />
        <Cs
          code={`// or add MCP to the existing API: dotnet add package ModelContextProtocol.AspNetCore
builder.Services.AddMcpServer()
    .WithHttpTransport()
    .WithToolsFromAssembly();

app.MapMcp("/mcp").RequireAuthorization("ManageBooks");

[McpServerToolType]
public class CatalogTools(LibraryDbContext db)
{
    [McpServerTool, Description("Searches the Maple Street Library catalog by part of a title.")]
    public Task<List<BookDto>> SearchBooks(
        [Description("Part of the title, e.g. 'whale'")] string title, CancellationToken ct) =>
        db.Books.Where(b => b.Title.Contains(title)).Select(BookMappings.AsDto).Take(10).ToListAsync(ct);
}`}
        />
        <p>
          The descriptions aren’t decoration. They’re what the model reads to
          decide when and how to call the tool, so write them like API docs for
          a new colleague.
        </p>
        <Callout variant="warn">
          An MCP endpoint is an API surface like any other: authenticate it,
          authorize per tool, and rate-limit it. Start with read-only tools.
          Write operations, like “waive this fine”, should require explicit
          human confirmation in the client.
        </Callout>
      </Topic>

      <ModuleTitle>Testing</ModuleTitle>

      <Topic id="unittest" no="58" title="Unit Testing with xUnit v3">
        <Tags level="Intermediate" badges={['.NET 11']} />
        <p>Test business logic in isolation, with dependencies faked out.</p>
        <Bash
          code={`dotnet new xunit --xunit-version v3 -n LibraryApi.Tests   # .NET 11 template; runs on Microsoft.Testing.Platform
dotnet add LibraryApi.Tests package NSubstitute             # or Moq`}
        />
        <RefTable
          headers={['xUnit v2', 'xUnit v3']}
          rows={[
            [<code>xunit</code>, <code>xunit.v3</code>],
            [
              'Test project is a library',
              <>
                Test project is an executable (
                <code>{'<OutputType>Exe</OutputType>'}</code>) that runs itself
              </>,
            ],
            [
              'Runs via VSTest',
              'Runs natively on Microsoft.Testing.Platform; VSTest still supported',
            ],
            [
              <code>IAsyncLifetime.InitializeAsync()</code>,
              <>
                Returns <code>ValueTask</code> instead of <code>Task</code>
              </>,
            ],
            [
              'No ambient test context',
              <>
                <code>TestContext.Current.CancellationToken</code> cancels work
                when a test times out or the run is aborted
              </>,
            ],
          ]}
        />
        <Cs
          code={`public class LoanServiceTests
{
    [Fact]
    public async Task Borrow_ReturnsNull_WhenBookMissing()
    {
        var ct = TestContext.Current.CancellationToken;
        var repo = Substitute.For<IBookRepository>();
        repo.GetByIdAsync(99, ct).Returns((Book?)null);

        var service = new LoanService(repo, TimeProvider.System);
        var result = await service.BorrowAsync(bookId: 99, memberId: 1, ct);

        Assert.Null(result);
    }

    [Theory]
    [InlineData(5)]
    [InlineData(6)]
    public void Borrow_Rejected_AtLoanLimit(int activeLoans)
        => Assert.Throws<LoanLimitReachedException>(() => LoanRules.EnsureCanBorrow(activeLoans, maxActiveLoans: 5));
}`}
        />
        <Bash
          code={`# .NET 11 dotnet test (Microsoft.Testing.Platform mode) run-level policies
dotnet test --timeout 90s                 # stop the whole run after 90 s (exit code 3)
dotnet test --maximum-failed-tests 5      # fail fast in CI (exit code 13)
dotnet test --results-directory-layout per-module`}
        />
        <p>
          Test <em>behavior</em>, not implementation. Pure rules like{' '}
          <code>LoanRules</code> need no mocks at all. Mock only at real
          boundaries: time, the network, the clock. When a test needs a
          database, prefer an integration test against a real one.
        </p>
      </Topic>

      <Topic
        id="integrationtest"
        no="59"
        title="Integration Testing with WebApplicationFactory & Testcontainers"
      >
        <Tags level="Advanced" badges={['EF Core 11']} />
        <p>
          Spin up the entire API in memory and hit it with real HTTP requests,
          against a real SQL Server running in a throwaway container.
        </p>
        <Cs
          code={`public class LibraryApiFactory : WebApplicationFactory<Program>, IAsyncLifetime
{
    private readonly MsSqlContainer _sql = new MsSqlBuilder()
        .WithImage("mcr.microsoft.com/mssql/server:2022-latest")
        .Build();

    protected override void ConfigureWebHost(IWebHostBuilder builder) =>
        builder.ConfigureTestServices(services =>
        {
            services.RemoveDbContext<LibraryDbContext>();   // EF Core 11 helper: no more ServiceDescriptor surgery
            services.AddDbContext<LibraryDbContext>(o => o.UseSqlServer(_sql.GetConnectionString()));
        });

    public async ValueTask InitializeAsync()
    {
        await _sql.StartAsync();
        using var scope = Services.CreateScope();
        await scope.ServiceProvider.GetRequiredService<LibraryDbContext>().Database.MigrateAsync();
    }

    public override async ValueTask DisposeAsync()
    {
        await _sql.DisposeAsync();
        await base.DisposeAsync();
    }
}

public class LoansApiTests(LibraryApiFactory factory) : IClassFixture<LibraryApiFactory>
{
    [Fact]
    public async Task BorrowingTheLastCopyTwice_Returns409()
    {
        var ct = TestContext.Current.CancellationToken;
        var client = factory.CreateClient();

        // Moby-Dick (id 3) has exactly one copy
        await client.PostAsJsonAsync("/api/loans", new { bookId = 3, memberId = 1 }, ct);
        var second = await client.PostAsJsonAsync("/api/loans", new { bookId = 3, memberId = 2 }, ct);

        Assert.Equal(HttpStatusCode.Conflict, second.StatusCode);
    }
}`}
        />
        <ul>
          <li>
            Since .NET 10, apps using top-level statements get a generated{' '}
            <code>public partial class Program</code>, so{' '}
            <code>{'WebApplicationFactory<Program>'}</code> works without adding
            it yourself.
          </li>
          <li>
            Testing <code>[Authorize]</code> endpoints? Register a test
            authentication handler in <code>ConfigureTestServices</code> that
            signs in a fake Librarian or Member.
          </li>
          <li>
            The EF in-memory provider doesn’t enforce constraints, transactions,
            or SQL translation. That’s why the race condition test above needs a
            real database.
          </li>
        </ul>
      </Topic>

      <Topic id="manualtest" no="60" title="Exploratory & Manual Testing Tools">
        <Tags level="Beginner" />
        <p>
          Automated tests don’t replace poking at an API by hand while building
          it.
        </p>
        <ul>
          <li>
            <strong>Scalar / Swagger UI</strong>: runs straight from the OpenAPI
            document, with no extra setup.
          </li>
          <li>
            <strong>Postman / Bruno</strong>: saved request collections and
            environment variables for tokens, shareable with a team. Bruno
            stores collections as plain files in Git.
          </li>
          <li>
            <strong>.http files</strong>: plain-text requests committed
            alongside your code, runnable from VS Code, Visual Studio, and
            Rider.
          </li>
        </ul>
        <Bash
          code={`@host = https://localhost:5001
@token = {{$dotenv LIBRARY_TOKEN}}

### Get a book
GET {{host}}/api/books/1
Authorization: Bearer {{token}}

### Borrow the last copy of The Time Machine
POST {{host}}/api/loans
Content-Type: application/json
Authorization: Bearer {{token}}

{ "bookId": 5, "memberId": 1 }

### Search with the QUERY method
QUERY {{host}}/api/books/search
Content-Type: application/json

{ "genres": ["Horror", "Gothic"], "publishedBefore": 1900, "availableOnly": true }`}
        />
      </Topic>

      <ModuleTitle>Deploy & Upgrade</ModuleTitle>

      <Topic id="iis" no="61" title="Kestrel, IIS & Reverse Proxies">
        <Tags level="Intermediate" />
        <p>
          ASP.NET Core always runs on its own built-in web server, Kestrel. IIS,
          nginx, YARP, or a cloud load balancer just sit in front of it.
        </p>
        <p>
          On Windows, you typically deploy with{' '}
          <strong>IIS as a reverse proxy</strong>, using the{' '}
          <strong>ASP.NET Core Module (ANCM)</strong>. Install the{' '}
          <strong>.NET 11 Hosting Bundle</strong> on the server first.
        </p>
        <Xml
          code={`<!-- web.config, generated by \`dotnet publish\` -->
<aspNetCore processPath="dotnet" arguments=".\\LibraryApi.dll"
            stdoutLogEnabled="false" hostingModel="InProcess" />`}
        />
        <p>
          <code>hostingModel="InProcess"</code> (the default) runs your app
          inside the IIS worker process, which is faster.{' '}
          <code>OutOfProcess</code> runs Kestrel separately, with IIS purely
          proxying.
        </p>
        <Cs
          code={`// behind nginx / a load balancer: trust X-Forwarded-For / X-Forwarded-Proto
builder.Services.Configure<ForwardedHeadersOptions>(o =>
{
    o.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
    o.KnownProxies.Add(IPAddress.Parse("10.0.0.10"));   // only trust your own proxy
});
app.UseForwardedHeaders();   // first in the pipeline`}
        />
        <p>
          Without forwarded headers, your app sees every request as coming from
          the proxy over plain HTTP. HTTPS redirection loops, rate limiting
          partitions everyone together, and logs show the wrong client IP.
        </p>
      </Topic>

      <Topic
        id="docker"
        no="62"
        title="Containers: Dockerfile & SDK Container Publishing"
      >
        <Tags level="Intermediate" badges={['.NET 11']} />
        <p>
          A container packages the app, the runtime, and every dependency into
          one portable image.
        </p>
        <h4>Option 1: no Dockerfile at all</h4>
        <Bash
          code={`dotnet publish -t:PublishContainer -p:ContainerRepository=maplestreet/library-api -p:ContainerImageTag=1.4.0

# .NET 11: reproducible image digests -- the same commit always produces the same image
dotnet publish -t:PublishContainer -p:SOURCE_DATE_EPOCH="$(git log -1 --pretty=%ct)"`}
        />
        <p>
          The SDK picks the right base image, runs as a non-root user, and
          listens on port 8080. In .NET 11 it can build multi-architecture
          images with Podman, prefers platform-native runtimes when available,
          and skips uploading layers the registry already has.
        </p>
        <h4>Option 2: a multi-stage Dockerfile</h4>
        <Bash
          code={`FROM mcr.microsoft.com/dotnet/sdk:11.0 AS build
WORKDIR /src
COPY *.csproj .
RUN dotnet restore                 # cached layer: only re-runs when dependencies change
COPY . .
RUN dotnet publish -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:11.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
USER $APP_UID                      # don't run as root
EXPOSE 8080
ENTRYPOINT ["dotnet", "LibraryApi.dll"]`}
        />
        <p>
          The multi-stage build keeps the final image small. The bulky SDK stays
          in the build stage, and only the compiled output ships. For the
          smallest, most locked-down image, combine <code>PublishAot</code> with
          a <strong>chiseled</strong> base image (no shell, no package manager).
        </p>
      </Topic>

      <Topic id="upgrade" no="63" title="Upgrading from .NET 10 to .NET 11">
        <Tags level="Intermediate" badges={['.NET 11']} />
        <h4>Should you upgrade?</h4>
        <RefTable
          headers={['Stay on .NET 10 (LTS) if…', 'Move to .NET 11 (STS) if…']}
          rows={[
            [
              'You prefer one big upgrade every two years; your platform team only certifies LTS releases',
              'You want unions, async validation, OpenAPI 3.2, EF Core 11, and the performance gains now. Both are supported until November 2028',
            ],
          ]}
        />
        <p>
          Coming from .NET 8 or 9? Those reached end of support on November 10,
          2026, so upgrade now, to either version.
        </p>
        <h4>The mechanical part</h4>
        <Bash
          code={`# 1. pin the new SDK in global.json:  "version": "11.0.100"
# 2. retarget every project (Directory.Build.props makes this one line)
#      <TargetFramework>net11.0</TargetFramework>
# 3. update packages -- Microsoft.AspNetCore.*, Microsoft.Extensions.*, EF Core -> 11.0.x
dotnet package update --project LibraryApi.csproj
# 4. build with the latest analyzers, then run every test
dotnet build -p:AnalysisLevel=latest
dotnet test`}
        />
        <Callout>
          Supply-chain tip: the .NET 11 SDK can enforce a{' '}
          <strong>minimum package publish age</strong>, so a version published
          an hour ago (possibly malicious) isn’t picked up automatically:{' '}
          <code>
            dotnet nuget update source nuget.org --min-publish-age-hours 48
          </code>
          .
        </Callout>
        <h4>Breaking changes worth checking</h4>
        <RefTable
          headers={['Area', 'Change', 'What to do']}
          rows={[
            [
              'OpenAPI',
              'Documents are 3.2 by default; Microsoft.OpenApi 3.x',
              <>
                Pin <code>OpenApi3_1</code> if tools lag; review custom
                transformers
              </>,
            ],
            [
              'Minimal APIs',
              'Endpoint filters run even when binding fails',
              'Make sure filters don’t assume arguments are bound',
            ],
            [
              'EF Core',
              'SQL Server compatibility level defaults to 160',
              <>
                Set <code>UseCompatibilityLevel(150)</code> for SQL Server 2019
              </>,
            ],
            [
              'EF Core',
              'Microsoft.Data.SqlClient 7: Entra ID auth moved out',
              <>
                Add <code>Microsoft.Data.SqlClient.Extensions.Azure</code>
              </>,
            ],
            [
              'EF Core',
              <>
                Tools packages no longer bring in <code>.Design</code>
              </>,
              <>
                Reference <code>Microsoft.EntityFrameworkCore.Design</code>{' '}
                directly
              </>,
            ],
            [
              'EF Core',
              <>
                <code>Migrate()</code> with no migrations throws; split queries
                throw on concurrent changes
              </>,
              'Remove stray Migrate() calls; add retry or AsSingleQuery()',
            ],
            [
              'Numerics',
              <>
                <code>double</code>→<code>decimal</code> conversions are now
                correctly rounded
              </>,
              <>
                Use <code>decimal</code> literals (<code>1.23m</code>) for
                money; re-run financial tests
              </>,
            ],
            [
              'Analyzers',
              <>
                <code>AnalysisLevel=latest</code> now really means .NET 11 rules
                (it used .NET 9 rules before)
              </>,
              'Expect new warnings; fix or suppress deliberately',
            ],
            [
              'Hardware',
              'Minimum CPU requirements were raised',
              'Check old build agents and on-premises servers',
            ],
          ]}
        />
        <Deepdive>
          Upgrading a large solution? GitHub Copilot’s app-modernization
          experience now has a visual <strong>.NET Upgrade canvas</strong> that
          shows assessment findings, tasks, and progress. Still read the
          official breaking-change lists for ASP.NET Core, EF Core, and the
          runtime. Tools can miss behavior changes.
        </Deepdive>
      </Topic>

      <Topic id="checklist" no="64" title="Capstone: Production Checklist">
        <Tags level="Advanced" />
        <p>
          You’ve built the Maple Street Library API piece by piece. Before any
          API goes live, walk this list. Each line points back to a topic in
          this guide.
        </p>
        <RefTable
          headers={['Area', 'Ready when…']}
          rows={[
            [
              'Contracts',
              'DTOs everywhere; OpenAPI published; paging capped; versioning strategy agreed',
            ],
            [
              'Correctness',
              'Validation on every input; expected failures are union cases → 4xx; races handled atomically or with concurrency tokens',
            ],
            [
              'Security',
              'Tokens from an identity provider; policies on every write; CORS lists exact origins; secrets in a vault; uploads validated',
            ],
            [
              'Resilience',
              'Typed HttpClients with a resilience handler; timeouts everywhere; CancellationToken passed down',
            ],
            [
              'Protection',
              'Rate limits per user/IP; response compression; output cache or HybridCache on hot reads',
            ],
            [
              'Operations',
              'Liveness + readiness probes; structured logs without PII; traces and metrics exported; alerts on p95 latency and 5xx rate',
            ],
            [
              'Data',
              'Migrations run as a deployment step; AsNoTracking on reads; indexes for every filter and sort',
            ],
            [
              'Delivery',
              'Unit + integration tests in CI; reproducible container image, non-root; SDK pinned in global.json',
            ],
          ]}
        />
        <Exercise
          id="ans-capstone"
          prompt={
            <>
              Final project: add <strong>holds</strong> to the library. A member
              can place a hold on a book with no copies available. When a copy
              is returned, the first member in the queue gets 3 days to collect
              it, and is notified in real time. Sketch the endpoints, the union
              type, and which topics you’d use.
            </>
          }
        >
          <ul>
            <li>
              <code>POST /api/holds</code> → union{' '}
              <code>
                PlaceHoldResult(HoldPlaced, CopyAvailableNow, AlreadyOnHold)
              </code>{' '}
              mapped to 201 / 409 / 409 (Union types, Minimal APIs).
            </li>
            <li>
              <code>DELETE /api/holds/{'{id}'}</code> with a resource-based “own
              holds only” policy (Authorization).
            </li>
            <li>
              A <code>Hold</code> entity with a unique index on (BookId,
              MemberId) and a position column. Use an atomic update when
              promoting the next hold (Relationships & migrations, Concurrency).
            </li>
            <li>
              On return: in one transaction, mark the loan returned and set{' '}
              <code>ReadyUntil = now + 3 days</code> using{' '}
              <code>TimeProvider</code>. Then push <code>HoldReady</code> via
              SignalR and a Server-Sent Event to the desk dashboard.
            </li>
            <li>
              A nightly hosted service expires uncollected holds and promotes
              the next member, tested with <code>FakeTimeProvider</code>.
            </li>
            <li>
              Integration test with Testcontainers: two returns racing for one
              hold queue must never assign the copy twice.
            </li>
          </ul>
        </Exercise>
      </Topic>
    </>
  )
}
