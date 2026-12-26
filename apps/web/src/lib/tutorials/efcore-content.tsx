import { highlightBash, highlightCsharp } from '#/lib/tutorials/highlight'
import type { NavGroup } from '#/lib/tutorials/shared'
import {
  Callout,
  Code,
  Exercise,
  ModuleTitle,
  RefTable,
  Tags,
  Topic,
} from '#/lib/tutorials/shared'

export const efCoreNav: Array<NavGroup> = [
  {
    title: '1 · Start here',
    items: [
      { id: 'start', label: 'Start here: what’s new in EF Core 11' },
      { id: 'setup', label: 'Setup & DbContext' },
    ],
  },
  {
    title: '2 · Modeling the schema',
    items: [
      { id: 'modeling', label: 'Modeling entities' },
      { id: 'relationships', label: 'Relationships' },
      { id: 'migrations', label: 'Migrations' },
      { id: 'keys', label: 'Keys, indexes & keyless types' },
      { id: 'inheritance', label: 'Inheritance mapping' },
      { id: 'shadow', label: 'Shadow properties & backing fields' },
    ],
  },
  {
    title: '3 · Reading & writing data',
    items: [
      { id: 'querying', label: 'Querying & LINQ translation' },
      { id: 'joins', label: 'Joins, MaxBy & GroupBy' },
      { id: 'tracking', label: 'Tracking, loading & N+1' },
      { id: 'writing', label: 'Writing data' },
      { id: 'owned', label: 'Complex types, JSON & converters' },
      { id: 'bulk', label: 'Bulk operations' },
      { id: 'rawsql', label: 'Raw SQL, procs & functions' },
      { id: 'search', label: 'Full-text, JSON & vector search' },
      { id: 'disconnected', label: 'Disconnected entities' },
    ],
  },
  {
    title: '4 · Cross-cutting concerns',
    items: [
      { id: 'advanced', label: 'Filters, interceptors & compiled queries' },
      { id: 'pooling', label: 'Pooling & connection resiliency' },
      { id: 'logging', label: 'Logging & diagnostics' },
      { id: 'tenancy', label: 'Multi-tenancy patterns' },
    ],
  },
  {
    title: '5 · Ecosystem & practice',
    items: [
      { id: 'whatsnew', label: 'Version history: EF Core 8 → 11' },
      { id: 'testing', label: 'Testing' },
      { id: 'performance', label: 'Performance checklist & pitfalls' },
      { id: 'aot', label: 'Compiled models & Native AOT' },
      { id: 'tooling', label: 'Seeding & design-time tooling' },
      { id: 'providers', label: 'Provider landscape' },
      { id: 'upgrade', label: 'Upgrading from EF Core 10 to 11' },
    ],
  },
]

const CS_TYPES = [
  'Console',
  'Random',
  'DateTime',
  'DateTimeOffset',
  'TimeSpan',
  'Task',
  'List',
  'IEnumerable',
  'IQueryable',
  'IList',
  'IReadOnlyCollection',
  'Dictionary',
  'Func',
  'Action',
  'Guid',
  'Exception',
  'InvalidOperationException',
  'ValueTask',
  'IWebHostBuilder',
  'ICurrentBranch',
  'CancellationToken',
  'DbContext',
  'DbSet',
  'DbContextOptions',
  'DbContextOptionsBuilder',
  'ModelBuilder',
  'EntityTypeBuilder',
  'IEntityTypeConfiguration',
  'PropertyAccessMode',
  'QueryTrackingBehavior',
  'EntityState',
  'EntityEntry',
  'DbUpdateConcurrencyException',
  'DbUpdateException',
  'DbQueryConcurrencyException',
  'SaveChangesInterceptor',
  'InterceptionResult',
  'DbContextEventData',
  'IDbContextFactory',
  'IDesignTimeDbContextFactory',
  'IsolationLevel',
  'MsSqlBuilder',
  'MsSqlContainer',
  'WebApplicationFactory',
  'IAsyncEnumerable',
  'SqlVector',
  'Book',
  'BookDetails',
  'BookDto',
  'Author',
  'BookAuthor',
  'Genre',
  'Member',
  'MemberTier',
  'LibraryCard',
  'Loan',
  'Reservation',
  'Branch',
  'Address',
  'Money',
  'Edition',
  'LibraryItem',
  'Dvd',
  'Magazine',
  'ShelfScan',
  'MostBorrowedRow',
  'BookConfiguration',
  'LibraryDbContext',
  'LibraryDbContextFactory',
  'LibraryApiFactory',
  'LogLevel',
  'HttpPut',
  'IActionResult',
  'EF',
  'DeleteBehavior',
  'MaxLength',
  'Required',
  'Column',
  'Owned',
  'Timestamp',
]

function Cs({ code }: { code: string }) {
  return <Code html={highlightCsharp(code, CS_TYPES)} />
}

function Bash({ code }: { code: string }) {
  return <Code html={highlightBash(code)} />
}

export function EfCoreContent() {
  return (
    <>
      <ModuleTitle>Module 1 — Start here</ModuleTitle>

      <Topic
        id="start"
        no="01"
        title="Start Here: How to Use This Guide & What’s New in EF Core 11"
      >
        <Tags level="Beginner" badges={['EF Core 11', '.NET 11']} />
        <p>
          This is a self-paced walk from your first <code>DbContext</code> to
          bulk operations, full-text search, multi-tenancy, and Native AOT,
          targeting <strong>EF Core 11</strong>, which shipped with{' '}
          <strong>.NET 11</strong> on November 10, 2026. Every example queries
          the same running schema, the <strong>Maple Street Library</strong>{' '}
          (books, members, loans, and fines), so you spend your attention on EF
          Core rather than on a new example in every chapter.
        </p>
        <p>
          Each topic explains the <em>why</em> (what EF and the database
          actually do) before the <em>what</em>. Each is tagged{' '}
          <strong>Beginner</strong>, <strong>Intermediate</strong>, or{' '}
          <strong>Advanced</strong>, and green badges mark features that are new
          in a recent release. Many topics end with a <em>Try it</em> exercise.
          Write your answer before revealing the solution.
        </p>
        <h4>Pick your path</h4>
        <RefTable
          headers={['If you are…', 'Read', 'Skip for now']}
          rows={[
            [
              'New to EF Core (or to ORMs)',
              'Modules 1–3 in order, then Testing and the Performance checklist',
              'Anything tagged Advanced',
            ],
            [
              'Coming from Dapper, Hibernate, or raw ADO.NET',
              'Setup, Modeling, then Tracking and Writing data carefully (the change tracker is the big difference)',
              'Basic LINQ',
            ],
            [
              'A working EF Core 8–10 developer',
              'Every topic with an EF Core 11 badge, then Upgrading',
              'Modules 1–2',
            ],
          ]}
        />
        <h4>EF Core 11 at a glance</h4>
        <RefTable
          headers={['Area', 'What’s new', 'Topic']}
          rows={[
            [
              'LINQ',
              <>
                <code>FullJoin</code>, <code>MaxBy</code>/<code>MinBy</code>,
                more <code>GroupBy</code> shapes
              </>,
              'Joins, MaxBy & GroupBy',
            ],
            [
              'Faster SQL',
              <>
                Pruned joins in split queries, no redundant{' '}
                <code>ORDER BY</code> keys or no-op <code>CAST</code>s
              </>,
              'Tracking, loading & N+1',
            ],
            [
              'Modeling',
              'Complex-type lambda chaining, keys and indexes on complex-type properties, TPT/TPC with complex types and JSON',
              'Complex types, JSON & converters',
            ],
            [
              'Search',
              <>
                Full-text catalogs and <code>FreeTextTable</code>,{' '}
                <code>JSON_CONTAINS</code>, <code>JsonPathExists</code>,
                experimental vector indexes
              </>,
              'Full-text, JSON & vector search',
            ],
            [
              'Migrations',
              <>
                <code>database update --add</code>,{' '}
                <code>migrations remove --offline</code>, snapshot conflicts in
                Git, <code>.config/dotnet-ef.json</code>
              </>,
              'Migrations',
            ],
            [
              'AOT',
              <>
                <code>PublishAot</code> generates the compiled model and
                precompiled queries automatically
              </>,
              'Compiled models & Native AOT',
            ],
            [
              'Testing',
              <>
                <code>services.RemoveDbContext&lt;T&gt;()</code> for test hosts
              </>,
              'Testing',
            ],
          ]}
        />
        <Callout variant="new">
          <strong>EF Core 11 requires .NET 11.</strong> If you need to stay on
          .NET 10 LTS, stay on EF Core 10 — every topic not badged{' '}
          <em>EF Core 11</em> works there too. Both are supported until November
          2028.
        </Callout>
      </Topic>

      <Topic id="setup" no="02" title="Setup & DbContext">
        <Tags level="Beginner" badges={['EF Core 11']} />
        <p>
          The schema starts tiny, with just <code>Book</code>, and grows only
          when a chapter needs it: <code>Member</code> and <code>Loan</code>{' '}
          arrive when we need borrowing, <code>Author</code> and{' '}
          <code>Genre</code> when we need richer relationships, and{' '}
          <code>Reservation</code> and <code>Branch</code> for the later
          chapters. One schema, every relationship shape, so nothing has to be
          re-explained from scratch each chapter.
        </p>
        <Bash
          code={`dotnet add package Microsoft.EntityFrameworkCore.SqlServer   # or Npgsql / Sqlite
dotnet add package Microsoft.EntityFrameworkCore.Design      # required explicitly for migrations
dotnet tool install --global dotnet-ef                       # or update: dotnet tool update -g dotnet-ef`}
        />
        <Cs
          code={`public class LibraryDbContext(DbContextOptions<LibraryDbContext> options) : DbContext(options)
{
    public DbSet<Book> Books => Set<Book>();
    // Members, Loans, Authors, Genres… join as later chapters need them

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(LibraryDbContext).Assembly);
    }
}`}
        />
        <p>DI registration in Program.cs:</p>
        <Cs
          code={`builder.Services.AddDbContext<LibraryDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("Library"))
           .UseQueryTrackingBehavior(QueryTrackingBehavior.NoTrackingWithIdentityResolution)
);`}
        />
        <p>
          A <code>DbContext</code> is two things at once: a{' '}
          <strong>unit of work</strong> and an <strong>identity map</strong>. As
          a unit of work, it batches every <code>Add</code>/<code>Update</code>/
          <code>Remove</code> you make and flushes them as one transaction when
          you call <code>SaveChangesAsync</code> — you&apos;re not talking to
          the database on every line, you&apos;re building up a set of intended
          changes. As an identity map, it guarantees that querying for the same
          row twice within one context returns the exact same C# object
          reference the second time, pulled from its internal change tracker
          rather than the database — which is also why a stale in-memory copy
          can silently diverge from what&apos;s actually in the table if
          something else updates that row concurrently.
        </p>
        <p>
          <code>AddDbContext</code> registers as <strong>Scoped</strong> — one
          instance per HTTP request — and that follows directly from what a
          DbContext is. Its identity map and pending-changes list only make
          sense for the lifetime of one unit of work; sharing it across requests
          would mean one caller&apos;s uncommitted changes leaking into
          another&apos;s query results. DbContext is also not thread-safe
          internally — its change tracker isn&apos;t synchronized — so two
          operations touching the same instance concurrently (a parallel{' '}
          <code>Task.WhenAll</code>, for instance) corrupt its internal state
          rather than just running slowly. That&apos;s the root cause behind
          &quot;A second operation was started on this context&quot; exceptions:
          it&apos;s not a networking issue, it&apos;s two threads mutating one
          tracker at once. Never register DbContext Singleton for the same
          reason — a singleton would accumulate tracked entities and pending
          changes across every request the app ever serves.
        </p>
        <Callout>
          For places that genuinely need concurrency against the same logical
          unit of work, use <code>IDbContextFactory&lt;T&gt;</code> (
          <code>AddDbContextFactory</code>) and create a fresh context per
          parallel branch instead.
        </Callout>
        <Callout variant="warn">
          <strong>EF Core 11 defaults:</strong> <code>UseSqlServer</code> now
          assumes SQL Server 2022 (compatibility level 160) and can emit{' '}
          <code>LEAST</code>/<code>GREATEST</code>. On SQL Server 2019 or older,
          set <code>sql =&gt; sql.UseCompatibilityLevel(150)</code>. It also
          ships with Microsoft.Data.SqlClient 7: if you sign in with Entra ID,
          add the <code>Microsoft.Data.SqlClient.Extensions.Azure</code>{' '}
          package.
        </Callout>
        <Exercise
          id="ex-setup"
          prompt={
            <>
              A background job runs{' '}
              <code>
                await Task.WhenAll(ids.Select(id =&gt;
                db.Books.FindAsync(id).AsTask()))
              </code>{' '}
              against one injected <code>LibraryDbContext</code> and
              intermittently throws &quot;A second operation was started on this
              context.&quot; Why, and what’s the fix?
            </>
          }
        >
          <p>
            All the lookups run concurrently against one context, and its change
            tracker isn’t thread-safe. Either await them one at a time, replace
            them with a single query (
            <code>db.Books.Where(b =&gt; ids.Contains(b.Id))</code> — one round
            trip, which is better anyway), or inject{' '}
            <code>IDbContextFactory&lt;LibraryDbContext&gt;</code> and create a
            separate context per parallel branch.
          </p>
        </Exercise>
      </Topic>

      <ModuleTitle>Module 2 — Modeling the schema</ModuleTitle>

      <Topic id="modeling" no="03" title="Modeling entities">
        <Tags level="Beginner" />
        <p>
          Under the hood, all three of these approaches — conventions,
          annotations, Fluent API — feed the same destination: EF builds an
          in-memory <strong>model</strong> (an <code>IModel</code>) that
          describes every entity type, property, key, and relationship before it
          ever touches a database. Migrations, queries, and change tracking all
          work off that model, not off your C# classes directly. Conventions
          populate it first, annotations override specific pieces of it, and
          Fluent API — evaluated last, in <code>OnModelCreating</code> — wins
          any conflict. That ordering is why Fluent API is described as
          &quot;the real answer&quot;: it&apos;s applied after everything else
          and can override any convention or annotation.
        </p>

        <h3>Conventions</h3>
        <p>
          Follow the naming rules and EF infers everything — <code>Id</code>{' '}
          becomes the primary key, navigation properties become foreign keys.
          This works by reflection: EF scans your entity classes and their
          properties at startup, matching property names and types against a
          fixed rule set (a property literally named <code>Id</code>, or{' '}
          <code>&lt;TypeName&gt;Id</code>, becomes the key; a{' '}
          <code>string</code> becomes <code>nvarchar(max)</code> unless told
          otherwise; a reference to another entity type becomes a foreign key
          relationship). Conventions are what make a brand-new entity class
          usable with zero configuration, and they&apos;re why EF Core
          &quot;just works&quot; for straightforward CRUD models — but
          they&apos;re inferring intent from shape, which is exactly why
          anything that deviates from the expected shape needs to be told
          explicitly.
        </p>
        <Cs
          code={`public class Book
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public int CopiesAvailable { get; set; }
}`}
        />

        <h3>Data annotations</h3>
        <Cs
          code={`public class Book
{
    public int Id { get; set; }

    [Required, MaxLength(200)]
    public string Title { get; set; } = string.Empty;

    [Column(TypeName = "char(13)")]
    public string Isbn { get; set; } = string.Empty;
}`}
        />

        <h3>Fluent API</h3>
        <p>
          The real answer for anything relational.{' '}
          <code>IEntityTypeConfiguration&lt;T&gt;</code> plus{' '}
          <code>ApplyConfigurationsFromAssembly</code> keeps this out of your
          domain classes entirely.
        </p>
        <Cs
          code={`public class BookConfiguration : IEntityTypeConfiguration<Book>
{
    public void Configure(EntityTypeBuilder<Book> builder)
    {
        builder.HasKey(b => b.Id);
        builder.Property(b => b.Title).IsRequired().HasMaxLength(200);
        builder.HasIndex(b => b.Isbn).IsUnique();
    }
}`}
        />
        <Callout>
          Rule of thumb: annotations for simple constraints on your own model,
          Fluent API for anything relational or multi-entity. In a Clean
          Architecture layout, Fluent API in the infrastructure layer keeps
          domain entities annotation-free.
        </Callout>
        <Exercise
          id="ex-modeling"
          prompt={
            <>
              <code>Book.Title</code> has <code>[MaxLength(200)]</code>, and{' '}
              <code>BookConfiguration</code> says{' '}
              <code>Property(b =&gt; b.Title).HasMaxLength(150)</code>. What
              column length does the migration generate?
            </>
          }
        >
          <p>
            <code>nvarchar(150)</code>. Conventions run first, annotations
            override them, and Fluent API runs last and wins any conflict.
          </p>
        </Exercise>
      </Topic>

      <Topic id="relationships" no="04" title="Relationships">
        <Tags level="Beginner" />
        <p>
          Every relationship in EF Core boils down to the same underlying
          mechanic — a foreign key column on one side pointing at a primary key
          on the other — dressed up differently depending on how many rows can
          point at how many other rows. What changes between 1:1, 1:N, and N:N
          isn&apos;t the storage mechanism so much as where the FK lives and
          whether a join table sits in between. Understanding that makes all
          four shapes below variations on one idea rather than four things to
          memorize separately. Loans need someone to borrow the book, so this is
          where <code>Member</code> joins the schema.
        </p>

        <h3>One-to-one — a member and their library card</h3>
        <p>
          A 1:1 relationship is really a 1:N relationship where you&apos;ve
          additionally promised EF that the &quot;many&quot; side will never
          have more than one row per parent — enforced by putting a{' '}
          <em>unique</em> constraint on the foreign key column.{' '}
          <code>LibraryCard.MemberId</code> is both the FK and (implicitly, via{' '}
          <code>HasOne().WithOne()</code>) a unique index. Whichever side holds
          the FK is the <strong>dependent</strong> — it can&apos;t exist without
          a parent — and the other is the <strong>principal</strong>. Here, a
          LibraryCard is meaningless without its Member, so it&apos;s the
          dependent; deleting the Member should cascade to it.
        </p>
        <Cs
          code={`public class Member
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public LibraryCard? Card { get; set; }
}

public class LibraryCard
{
    public int Id { get; set; }
    public string CardNumber { get; set; } = "";
    public int MemberId { get; set; }
    public Member Member { get; set; } = null!;
}`}
        />
        <Cs
          code={`builder.Entity<Member>()
    .HasOne(m => m.Card)
    .WithOne(c => c.Member)
    .HasForeignKey<LibraryCard>(c => c.MemberId);`}
        />

        <h3>One-to-many — a member and their loans</h3>
        <Cs
          code={`public class Member
{
    public List<Loan> Loans { get; } = [];
}
public class Loan
{
    public int Id { get; set; }
    public DateTime DueOn { get; set; }
    public int MemberId { get; set; }
    public Member Member { get; set; } = null!;
}`}
        />
        <p>
          EF infers this automatically from the navigation plus FK naming —
          Fluent API is only needed for delete behavior:
        </p>
        <Cs
          code={`builder.Entity<Loan>()
    .HasOne(l => l.Member)
    .WithMany(m => m.Loans)
    .OnDelete(DeleteBehavior.Cascade);`}
        />

        <h3>Many-to-many — books and authors</h3>
        <p>
          Most books have one author, but a co-authored book has several, and an
          author writes many books. Relational databases have no native way to
          store &quot;many rows relate to many other rows&quot; — a single FK
          column can only point at one row. So a many-to-many relationship is
          always, underneath, two one-to-many relationships meeting at a third
          table in the middle (<code>BookAuthors</code>, with FK columns
          pointing at both <code>Books</code> and <code>Authors</code>). EF Core
          has supported implicit join tables (no join entity class) since EF5 —
          it generates and manages that middle table for you invisibly:
        </p>
        <Cs
          code={`public class Book
{
    public List<Author> Authors { get; } = [];
}
public class Author
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public List<Book> Books { get; } = [];
}

builder.Entity<Book>()
    .HasMany(b => b.Authors)
    .WithMany(a => a.Books)
    .UsingEntity(j => j.ToTable("BookAuthors"));`}
        />
        <p>
          If the join needs its own data — say, <code>Position</code> (the
          author&apos;s place in the byline) — use an explicit join entity: two
          one-to-many relationships stitched together instead.
        </p>
        <Cs
          code={`public class BookAuthor
{
    public int BookId { get; set; }
    public Book Book { get; set; } = null!;
    public int AuthorId { get; set; }
    public Author Author { get; set; } = null!;
    public int Position { get; set; }
}`}
        />

        <h3>Self-referencing — the genre tree</h3>
        <p>
          Genres nest: Fiction is the parent of Classics, Horror, Adventure,
          Fantasy, and Science Fiction, so each <code>Genre</code> points at
          another row in the same table.
        </p>
        <Cs
          code={`public class Genre
{
    public int? ParentId { get; set; }
    public Genre? Parent { get; set; }
    public List<Genre> Children { get; } = [];
}

builder.Entity<Genre>()
    .HasOne(g => g.Parent)
    .WithMany(g => g.Children)
    .HasForeignKey(g => g.ParentId)
    .OnDelete(DeleteBehavior.Restrict);`}
        />
        <Exercise
          id="ex-relationships"
          prompt={
            <>
              Why does the genre tree use <code>DeleteBehavior.Restrict</code>{' '}
              instead of <code>Cascade</code>?
            </>
          }
        >
          <p>
            Two reasons. Cascading a self-reference would let deleting
            &quot;Fiction&quot; silently wipe every sub-genre beneath it, and
            SQL Server rejects cascade paths that can cycle back to the same
            table anyway. <code>Restrict</code> forces you to re-parent or
            delete the children deliberately first.
          </p>
        </Exercise>
      </Topic>

      <Topic id="migrations" no="05" title="Migrations">
        <Tags level="Intermediate" badges={['EF Core 11']} />
        <Bash
          code={`dotnet ef migrations add InitialCreate
dotnet ef database update
dotnet ef migrations remove          # undo the last unapplied migration
dotnet ef migrations add AddReservations
dotnet ef database update PreviousMigrationName   # roll back to a point

# EF Core 11: scaffold AND apply in one step (compiled on the fly with Roslyn)
dotnet ef database update AddHolds --add

# EF Core 11: remove the last migration without touching the database
dotnet ef migrations remove --offline`}
        />
        <p>
          A migration is how EF turns a change to your C# model into a change to
          the actual database schema, without you hand-writing{' '}
          <code>ALTER TABLE</code> statements. When you run{' '}
          <code>migrations add</code>, EF compares your current model against a
          saved <strong>snapshot</strong> of what the model looked like as of
          the last migration — a plain C# file (<code>*ModelSnapshot.cs</code>)
          that&apos;s really just a serialized copy of the model discussed in
          Modeling entities. Whatever&apos;s different becomes the new
          migration&apos;s <code>Up()</code> method (and, mechanically inverted,
          its <code>Down()</code>); the snapshot is then updated to match. This
          is why the snapshot file must never be hand-edited: it&apos;s
          EF&apos;s source of truth for &quot;what the database should currently
          look like,&quot; and editing it out of sync with the actual migration
          history desynchronizes every future diff.
        </p>
        <p>
          Each migration produces a <code>Migration</code> class with{' '}
          <code>Up()</code>/<code>Down()</code>, plus that updated model
          snapshot. <code>database update</code> then runs any pending
          migrations&apos; <code>Up()</code> methods against the real database,
          in order, tracked via a <code>__EFMigrationsHistory</code> table so EF
          knows which ones have already been applied.
        </p>
        <ul>
          <li>
            <strong>Never hand-edit the snapshot file</strong> — let{' '}
            <code>dotnet ef</code> regenerate it.
          </li>
          <li>
            <code>dotnet ef migrations script --idempotent</code> produces raw
            SQL for DBAs who won&apos;t allow <code>database update</code>{' '}
            directly against production.
          </li>
          <li>
            Multiple <code>DbContext</code>s in one project? Pass{' '}
            <code>--context LibraryDbContext</code>.
          </li>
          <li>
            Seeding:{' '}
            <code>
              HasData(new Genre {'{'} Id = 1, Name = &quot;Fiction&quot; {'}'})
            </code>{' '}
            — static data baked into migrations, not for anything that changes
            at runtime.
          </li>
        </ul>

        <h4>EF Core 11 tooling that teams will love</h4>
        <ul>
          <li>
            <strong>Divergent migrations become merge conflicts.</strong> The
            model snapshot records the latest migration ID. If two branches each
            add a migration, Git flags a conflict instead of letting both slip
            through and producing a broken history.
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
            <code>--context &quot;*&quot;</code> targets every DbContext in the
            project at once, for list, script, update, and drop.
          </li>
          <li>
            <code>ExcludeForeignKeyFromMigrations()</code> keeps a relationship
            in the model but skips the database constraint — handy for legacy
            databases whose data doesn&apos;t satisfy the FK.
          </li>
        </ul>
        <Callout variant="warn">
          Avoid calling <code>db.Database.Migrate()</code> at startup when
          several instances deploy at once. Generate an idempotent script or a
          migration bundle (<code>dotnet ef migrations bundle</code>) and run it
          as a deployment step. <code>Migrate()</code> throws if the model has
          changes that no migration captures, and also when the assembly
          contains no migrations at all.
        </Callout>
        <Exercise
          id="ex-migrations"
          prompt={
            <>
              You and a teammate each add a migration on separate branches. When
              you merge, Git reports a conflict in{' '}
              <code>LibraryDbContextModelSnapshot.cs</code>. How do you resolve
              it?
            </>
          }
        >
          <p>
            Don’t hand-merge the snapshot. Take the main branch’s version of the
            snapshot, delete your own migration (
            <code>dotnet ef migrations remove --offline</code> if it isn’t
            applied anywhere), then run <code>migrations add</code> again so
            your change is re-scaffolded on top of your teammate’s. The conflict
            is the feature: it stops two migrations from both claiming to follow
            the same parent.
          </p>
        </Exercise>
      </Topic>

      <Topic id="keys" no="06" title="Keys, indexes & keyless types">
        <Tags level="Intermediate" />
        <h3>Composite keys</h3>
        <p>
          Some entities are only unique by a combination of columns — only
          Fluent API can express this, there&apos;s no annotation for it:
        </p>
        <Cs
          code={`public class BookAuthor
{
    public int BookId { get; set; }
    public int AuthorId { get; set; }
    public int Position { get; set; }
}

builder.Entity<BookAuthor>().HasKey(ba => new { ba.BookId, ba.AuthorId });`}
        />

        <h3>Alternate keys</h3>
        <p>
          A uniqueness constraint EF can use as an FK target that{' '}
          <em>isn&apos;t</em> the primary key — a book&apos;s ISBN, say:
        </p>
        <Cs code={`builder.Entity<Book>().HasAlternateKey(b => b.Isbn);`} />

        <h3>Indexes</h3>
        <p>
          An index is a separate, ordered data structure the database maintains
          alongside a table so it can find matching rows without scanning every
          row — the same reason a book&apos;s index beats reading every page to
          find a topic. It costs write performance (every insert/update also has
          to update the index) to buy read performance, so indexes go on columns
          actually filtered or joined on in real queries, not on every column
          defensively. A composite index like the one on{' '}
          <code>(MemberId, DueOn)</code> only helps queries that filter on{' '}
          <code>MemberId</code> alone or on both columns together, in that order
          — it doesn&apos;t help a query that filters on <code>DueOn</code>{' '}
          alone, because the structure is sorted by the first column first.
        </p>
        <Cs
          code={`builder.Entity<Book>().HasIndex(b => b.Isbn).IsUnique();

builder.Entity<Loan>()
    .HasIndex(l => new { l.MemberId, l.DueOn });

// Filtered — only index books still on the shelves, smaller and faster
builder.Entity<Book>()
    .HasIndex(b => b.Title)
    .HasFilter("[IsWithdrawn] = 0");

// EF Core 11: indexes (and keys) can target complex-type properties
builder.Entity<Book>()
    .HasIndex(b => b.Details.Publisher);`}
        />

        <h3>Keyless entity types</h3>
        <p>
          For mapping a database view or a raw query result that has no natural
          primary key — <code>HasNoKey()</code> tells EF not to expect one and
          not to track it:
        </p>
        <Cs
          code={`public class MostBorrowedRow
{
    public string Title { get; set; } = "";
    public int TimesBorrowed { get; set; }
}

builder.Entity<MostBorrowedRow>().HasNoKey().ToView("MostBorrowedBooks");`}
        />
        <Exercise
          id="ex-keys"
          prompt={
            <>
              The overdue report runs{' '}
              <code>Where(l =&gt; l.DueOn &lt; today)</code> across all members
              and is slow, even though there’s an index on{' '}
              <code>(MemberId, DueOn)</code>. Why doesn’t the index help, and
              what would?
            </>
          }
        >
          <p>
            The composite index is sorted by <code>MemberId</code> first, so a
            filter on <code>DueOn</code> alone can’t seek into it. Add an index
            that leads with <code>DueOn</code> — ideally filtered to{' '}
            <code>[ReturnedOn] IS NULL</code>, since the report only cares about
            open loans.
          </p>
        </Exercise>
      </Topic>

      <Topic id="inheritance" no="07" title="Inheritance mapping">
        <Tags level="Intermediate" badges={['EF Core 11']} />
        <p>
          C# inheritance and relational tables don&apos;t map onto each other
          naturally — a table is a flat set of columns, a class hierarchy is a
          tree of increasingly specific shapes. EF Core has to pick a strategy
          for flattening that tree into tables, and it offers all three of the
          standard ones, each trading off differently between query speed,
          storage efficiency, and schema normalization. Suppose the library
          starts lending DVDs and magazines too: everything on the shelf becomes
          a <code>LibraryItem</code>.
        </p>
        <Cs
          code={`public abstract class LibraryItem
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
}
public class Book : LibraryItem { public string Isbn { get; set; } = ""; public int Pages { get; set; } }
public class Dvd : LibraryItem { public int RuntimeMinutes { get; set; } }
public class Magazine : LibraryItem { public int IssueNumber { get; set; } }`}
        />

        <h3>Table-per-hierarchy (TPH) — the default</h3>
        <p>
          One table for the whole hierarchy, plus a discriminator column. Every
          column any subtype needs exists on that single table — a{' '}
          <code>Book</code> row has real values in <code>Isbn</code> and{' '}
          <code>Pages</code> and a <code>NULL</code> in{' '}
          <code>RuntimeMinutes</code> and <code>IssueNumber</code>, and vice
          versa for a <code>Dvd</code> or <code>Magazine</code> row. The hidden{' '}
          <code>ItemType</code> discriminator column is how EF knows, when
          materializing a row, which C# subclass to construct. Reading any item
          — regardless of subtype — is one table, no JOIN, which is fast; the
          cost is paid in schema cleanliness, since the table accumulates every
          subtype&apos;s columns as nullable, whether or not a given row uses
          them.
        </p>
        <Cs
          code={`builder.Entity<LibraryItem>()
    .HasDiscriminator<string>("ItemType")
    .HasValue<Book>("Book")
    .HasValue<Dvd>("Dvd")
    .HasValue<Magazine>("Magazine");`}
        />

        <h3>Table-per-type (TPT)</h3>
        <p>
          One table per class, joined by shared key — a{' '}
          <code>LibraryItems</code> table with the shared <code>Id</code>/
          <code>Title</code> columns, plus a <code>Books</code> table holding
          only <code>Isbn</code>/<code>Pages</code> for rows that are that
          subtype, linked by matching primary key. This is straightforward
          relational normalization — no column ever holds a NULL because it
          belongs to a different subtype — but reconstructing a{' '}
          <code>Book</code> means joining <code>LibraryItems</code> to{' '}
          <code>Books</code>, and querying across the whole hierarchy for all
          items regardless of type means joining across every subtype table via{' '}
          <code>UNION</code>-like logic. The normalization is real, and so is
          the JOIN cost on every read.
        </p>
        <Cs
          code={`builder.Entity<LibraryItem>().ToTable("LibraryItems");
builder.Entity<Book>().ToTable("Books");
builder.Entity<Dvd>().ToTable("Dvds");
builder.Entity<Magazine>().ToTable("Magazines");`}
        />

        <h3>Table-per-concrete-type (TPC)</h3>
        <p>
          One fully independent table per concrete class, each with its own copy
          of the base columns — <code>Books</code> has its own <code>Id</code>/
          <code>Title</code> plus <code>Isbn</code>/<code>Pages</code>,{' '}
          <code>Dvds</code> has its own copy plus <code>RuntimeMinutes</code>.
          No JOINs to reconstruct any single subtype, and no wasted nullable
          columns — but because each table&apos;s <code>Id</code> is
          independently generated, two different tables can produce the same ID
          value, so there&apos;s no single-table uniqueness guarantee across the
          hierarchy unless you deliberately partition the ID ranges or use
          GUIDs. Querying across the whole hierarchy also costs a{' '}
          <code>UNION ALL</code> across every concrete table, since there&apos;s
          no longer one shared table to query directly.
        </p>
        <Cs
          code={`builder.Entity<LibraryItem>().UseTpcMappingStrategy();
builder.Entity<Book>().ToTable("Books");
builder.Entity<Dvd>().ToTable("Dvds");
builder.Entity<Magazine>().ToTable("Magazines");`}
        />
        <Callout>
          Default to TPH unless you have a concrete reason not to — it&apos;s
          what EF optimizes for, and the &quot;wide nullable table&quot; cost is
          usually smaller in practice than the JOIN cost of TPT or the
          duplication cost of TPC.
        </Callout>
        <Callout variant="new">
          <strong>EF Core 11:</strong> TPT and TPC now work with complex types
          and JSON columns. Before, a subtype in a TPT/TPC hierarchy couldn’t
          carry a <code>ComplexProperty</code> or a <code>ToJson()</code>{' '}
          mapping, which pushed people back to TPH even when they didn’t want
          it.
        </Callout>
      </Topic>

      <Topic id="shadow" no="08" title="Shadow properties & backing fields">
        <Tags level="Intermediate" />
        <h3>Shadow properties</h3>
        <p>
          Modeling entities established that EF&apos;s model — not your C# class
          — is what actually drives queries and schema. A shadow property makes
          that gap visible: it&apos;s an entry in the model with no backing CLR
          property at all, so EF tracks and persists a value for it purely at
          the metadata level, accessible only through the change tracker&apos;s
          string-keyed <code>Property(&quot;Name&quot;)</code> API rather than a
          normal dot-accessed member.
        </p>
        <p>
          A column that exists in the database and in EF&apos;s model, but has
          no corresponding CLR property — useful for FK columns you don&apos;t
          want cluttering a domain entity, or audit columns a domain model
          shouldn&apos;t know about:
        </p>
        <Cs
          code={`builder.Entity<Loan>()
    .Property<DateTime>("CreatedAt")
    .HasDefaultValueSql("GETUTCDATE()");

// read/write it via the change tracker, not a property
context.Entry(loan).Property("CreatedAt").CurrentValue = DateTime.UtcNow;

// and query it with EF.Property
var recent = context.Loans.Where(l => EF.Property<DateTime>(l, "CreatedAt") > cutoff);`}
        />

        <h3>Backing fields</h3>
        <p>
          Point EF at a private field instead of a public property setter — lets
          a domain entity expose a read-only collection publicly while EF still
          mutates the underlying field directly. A <code>Member</code> should
          only gain loans through a <code>Borrow</code> method that checks the
          5-loan limit, never through a public <code>Loans.Add</code>:
        </p>
        <Cs
          code={`public class Member
{
    private readonly List<Loan> _loans = [];
    public IReadOnlyCollection<Loan> Loans => _loans.AsReadOnly();

    public Loan Borrow(Book book, DateTime today)
    {
        if (_loans.Count(l => l.ReturnedOn == null) >= 5)
            throw new InvalidOperationException("Loan limit reached.");
        var loan = new Loan { Book = book, DueOn = today.AddDays(14) };
        _loans.Add(loan);
        return loan;
    }
}

builder.Entity<Member>()
    .Navigation(m => m.Loans)
    .UsePropertyAccessMode(PropertyAccessMode.Field);`}
        />
      </Topic>

      <ModuleTitle>Module 3 — Reading & writing data</ModuleTitle>

      <Topic id="querying" no="09" title="Querying & LINQ translation">
        <Tags level="Beginner" />
        <p>
          EF translates expression trees into SQL — it does not execute in
          memory.
        </p>
        <Cs
          code={`var horror = await context.Books
    .Where(b => b.Genre.Name == "Horror")
    .OrderByDescending(b => b.PublishedYear)
    .Select(b => new { b.Title, b.PublishedYear })
    .ToListAsync(ct);`}
        />
        <p>
          A LINQ query against a <code>DbSet</code> doesn&apos;t run in C# at
          all until you enumerate it — each method call (<code>Where</code>,{' '}
          <code>OrderByDescending</code>, <code>Select</code>) builds up an{' '}
          <strong>expression tree</strong>, a data structure describing the
          query rather than executing it. Only when you call{' '}
          <code>ToListAsync()</code>, <code>FirstAsync()</code>, or otherwise
          enumerate does EF&apos;s query pipeline walk that tree, translate each
          node into the target database&apos;s SQL dialect, and send it over the
          wire. This is the entire reason EF can support SQL Server, PostgreSQL,
          and SQLite behind identical C# — the same expression tree, translated
          by three different providers into three different SQL syntaxes.
          It&apos;s also why query composition works:{' '}
          <code>context.Books.Where(...).OrderBy(...)</code> keeps building the
          same tree across multiple lines without hitting the database until the
          final enumeration.
        </p>
        <p>
          Anything EF can&apos;t translate — a custom C# method, most
          culture-specific string comparisons — throws at runtime. Since EF Core
          3.0, only the <em>final</em> <code>Select</code> may fall back to
          client evaluation; an untranslatable <code>Where</code> or{' '}
          <code>OrderBy</code> throws rather than quietly pulling the whole
          table into memory to filter it in C#.
        </p>

        <h3>Parameterized collections</h3>
        <p>
          <code>Contains</code> over a local list is the classic way to fetch
          &quot;these specific books.&quot; EF sends one SQL parameter per value
          (padded to a few fixed sizes so the plan cache isn&apos;t flooded)
          rather than one JSON parameter unpacked with <code>OPENJSON</code>.
          That gives the database real cardinality estimates, and better plans:
        </p>
        <Cs
          code={`int[] ids = [3, 7, 19];
var picked = await context.Books.Where(b => ids.Contains(b.Id)).ToListAsync(ct);
// WHERE [b].[Id] IN (@ids1, @ids2, @ids3)`}
        />
        <Callout>
          Always prefer <code>Select</code> projections over pulling full
          entities when you only need a few columns — smaller result sets, no
          unnecessary tracking, a leaner generated <code>SELECT</code>.
        </Callout>
        <Exercise
          id="ex-querying"
          prompt={
            <>
              Will this run, and if so, where does each part execute?{' '}
              <code>
                context.Books.Where(b =&gt; b.CopiesAvailable &gt; 0).Select(b
                =&gt; FormatTitle(b.Title)).ToListAsync()
              </code>{' '}
              (<code>FormatTitle</code> is your own C# method.)
            </>
          }
        >
          <p>
            It runs. The <code>Where</code> is translated to SQL, and EF fetches
            only <code>Title</code> for the matching rows. Because{' '}
            <code>FormatTitle</code> is in the <em>final</em> projection, EF
            calls it in C# on each materialized row. Move the same call into the{' '}
            <code>Where</code> and the query throws instead.
          </p>
        </Exercise>
      </Topic>

      <Topic id="joins" no="10" title="Joins, MaxBy & GroupBy">
        <Tags level="Intermediate" badges={['EF Core 11', '.NET 11']} />
        <p>
          Navigation properties cover most joins — <code>b.Genre.Name</code>{' '}
          already becomes an <code>INNER JOIN</code>. Explicit join operators
          are for data with no navigation between them: an import table, a
          scanner feed, a reporting view.
        </p>

        <h4>LeftJoin and RightJoin</h4>
        <p>
          A left join used to mean the infamous <code>GroupJoin</code> +{' '}
          <code>SelectMany</code> + <code>DefaultIfEmpty</code> triple. LINQ now
          has real <code>LeftJoin</code>/<code>RightJoin</code> operators, and
          EF translates them directly to <code>LEFT JOIN</code>/
          <code>RIGHT JOIN</code>:
        </p>
        <Cs
          code={`// every book, with its author's name when there is an author row
var catalog = await context.Books
    .LeftJoin(context.Authors,
        b => b.AuthorId,
        a => a.Id,
        (b, a) => new { b.Title, Author = a != null ? a.Name : "(unknown)" })
    .ToListAsync(ct);`}
        />

        <h4>FullJoin (EF Core 11): unmatched rows from both sides</h4>
        <p>
          .NET 11 adds <code>FullJoin</code>, and EF Core 11 translates it to{' '}
          <code>FULL JOIN</code>. The textbook use is reconciliation. Here, the
          annual stocktake compares the catalog against what the shelf scanner
          actually found:
        </p>
        <Cs
          code={`var stocktake = await context.Books
    .FullJoin(context.ShelfScans,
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

        <h4>MaxBy / MinBy (EF Core 11): the element, not just the value</h4>
        <p>
          <code>Max(m =&gt; m.Loans.Count)</code> tells you the highest loan
          count; it doesn&apos;t tell you <em>who</em>. <code>MaxBy</code>{' '}
          returns the row itself, translated to <code>ORDER BY ... DESC</code>{' '}
          plus <code>TOP(1)</code>:
        </p>
        <Cs
          code={`var topReader = await context.Members.MaxByAsync(m => m.Loans.Count(), ct);
var oldestBook = await context.Books.MinByAsync(b => b.PublishedYear, ct);`}
        />

        <h4>GroupBy translates more shapes (EF Core 11)</h4>
        <p>
          Grouping and then reaching into the &quot;top&quot; row of each group
          — including through a navigation — used to throw. It now translates:
        </p>
        <Cs
          code={`// each genre's most recently published book, with its genre name
var newestPerGenre = await context.Books
    .GroupBy(b => b.GenreId)
    .Select(g => g.OrderByDescending(b => b.PublishedYear)
                  .Select(b => new { b.Title, Genre = b.Genre.Name })
                  .First())
    .ToListAsync(ct);`}
        />
        <Exercise
          id="ex-joins"
          prompt={
            <>
              Rewrite this old-style left join using <code>LeftJoin</code>:{' '}
              <code>
                from b in Books join a in Authors on b.AuthorId equals a.Id into
                g from a in g.DefaultIfEmpty() select new {'{'} b.Title, a.Name{' '}
                {'}'}
              </code>
            </>
          }
        >
          <Cs
            code={`context.Books.LeftJoin(context.Authors,
    b => b.AuthorId, a => a.Id,
    (b, a) => new { b.Title, Name = a != null ? a.Name : null });`}
          />
          <p>Same SQL, a fraction of the ceremony.</p>
        </Exercise>
      </Topic>

      <Topic id="tracking" no="11" title="Tracking, loading, and N+1">
        <Tags level="Intermediate" badges={['EF Core 11']} />
        <p>The single biggest performance lever in EF Core.</p>
        <Cs
          code={`// Tracked — snapshots every property, needed if you'll SaveChanges
var book = await context.Books.FirstAsync(b => b.Id == 3, ct);

// Untracked — skip snapshotting, use for read-only queries
var books = await context.Books.AsNoTracking().ToListAsync(ct);`}
        />
        <p>
          The change tracker is the mechanism that makes{' '}
          <code>SaveChangesAsync</code> know what to write without you telling
          it explicitly. When EF loads a tracked entity, it takes an internal
          snapshot of every property&apos;s value at that moment. Later,{' '}
          <code>SaveChangesAsync</code> compares the entity&apos;s current
          values against that snapshot, property by property, and generates an{' '}
          <code>UPDATE</code> containing only the columns that actually changed.
          That snapshotting — allocating and maintaining a shadow copy of every
          tracked entity — is real overhead: CPU to compare on every save,
          memory to hold the snapshots, and it compounds across large result
          sets. <code>AsNoTracking()</code> skips all of it: EF materializes the
          entities and hands them to you, but never registers them with the
          tracker, so there&apos;s nothing to snapshot, compare, or later
          mistakenly try to save. That&apos;s why reads use{' '}
          <code>AsNoTracking()</code> plus projections and writes use tracked
          entities plus domain methods — that split is the standard EF Core
          performance pattern, not just a stylistic preference.
        </p>

        <h3>Loading related data</h3>
        <Cs
          code={`// Eager — one query (or split queries, see below)
var members = await context.Members.Include(m => m.Loans).ToListAsync(ct);

// Explicit — load on demand after the fact
await context.Entry(member).Collection(m => m.Loans).LoadAsync(ct);

// Lazy — fires automatically on access (needs Proxies package + virtual props)`}
        />
        <Callout variant="warn">
          Lazy loading needs <code>Microsoft.EntityFrameworkCore.Proxies</code>,{' '}
          <code>UseLazyLoadingProxies()</code>, and <code>virtual</code>{' '}
          navigation properties. Avoid it in web APIs — it&apos;s the classic
          N+1 generator, firing one query per iteration without any visible
          signal in the code that it&apos;s happening.
        </Callout>

        <h3>N+1, concretely</h3>
        <p>
          This is what &quot;N+1&quot; names: one query to fetch N rows,
          followed by N more queries — one per row — to fetch each row&apos;s
          related data, because that access happened lazily or inside a loop
          instead of being requested up front. The database round-trip cost, not
          the byte count, is what makes this expensive: one query returning
          related data for 500 members in a single round trip is dramatically
          cheaper than 501 separate round trips fetching similar data, even if
          the total bytes are alike. <code>Include</code> collapses that back
          into one round trip (or one per collection, with{' '}
          <code>AsSplitQuery</code>) by telling EF up front exactly what related
          data the query will need, so it can be fetched alongside the main
          result instead of triggered reactively.
        </p>
        <Cs
          code={`// BAD — 1 query for members, then N queries for loans
var members = await context.Members.ToListAsync(ct);
foreach (var m in members) { var count = m.Loans.Count; }

// GOOD — 1 query total
var members = await context.Members.Include(m => m.Loans).ToListAsync(ct);

// BETTER for read-only screens — project exactly what you need
var summary = await context.Members
    .Select(m => new { m.Name, OpenLoans = m.Loans.Count(l => l.ReturnedOn == null) })
    .ToListAsync(ct);`}
        />

        <h3>Split queries</h3>
        <p>
          <code>Include</code>-ing multiple collections on one entity generates
          a single JOIN that can cartesian-explode. A relational JOIN produces
          one output row per matching combination, so joining Members to both
          Loans and Reservations doesn&apos;t give you &quot;each member&apos;s
          loans plus each member&apos;s reservations&quot; — it gives you every{' '}
          <em>combination</em> of a member&apos;s loans and reservations, with
          the member&apos;s own columns repeated once per combination. A member
          with 10 loans in their history and 5 reservations doesn&apos;t come
          back as 15 rows, it comes back as 50, each carrying a duplicate copy
          of the member data EF then has to deduplicate client-side. With more
          collections or bigger counts, that multiplication turns a modest query
          into a genuinely enormous result set.
        </p>
        <Cs
          code={`var members = await context.Members
    .Include(m => m.Loans)
    .Include(m => m.Reservations)
    .AsSplitQuery()   // separate SELECT per collection, not one giant JOIN
    .ToListAsync(ct);`}
        />
        <h4>EF Core 11: faster SQL with no code changes</h4>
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
        </ul>
        <Callout variant="warn">
          <strong>Behavior change in EF Core 11:</strong> split queries now
          throw <code>DbQueryConcurrencyException</code> instead of silently
          returning empty collections when data changes between their
          statements. Retry, run them inside a snapshot transaction, or switch
          that query to <code>AsSingleQuery()</code>.
        </Callout>
        <Exercise
          id="ex-tracking"
          prompt={
            <>
              The member dashboard loads each member with{' '}
              <code>Include(m =&gt; m.Loans)</code> and{' '}
              <code>Include(m =&gt; m.Reservations)</code>, only to display
              their name and two counts. What would you change?
            </>
          }
        >
          <p>
            Drop both <code>Include</code>s and project:{' '}
            <code>
              Select(m =&gt; new {'{'} m.Name, Loans = m.Loans.Count(),
              Reservations = m.Reservations.Count() {'}'})
            </code>
            . EF turns the counts into subqueries, returns one small row per
            member, tracks nothing, and there’s no cartesian explosion to split
            around.
          </p>
        </Exercise>
      </Topic>

      <Topic id="writing" no="12" title="Writing data">
        <Tags level="Intermediate" />
        <p>Change tracker states, transactions, and optimistic concurrency.</p>
        <Cs
          code={`context.Books.Add(new Book { Title = "Dracula" });   // → Added
context.Entry(book).State = EntityState.Modified;     // manual, rarely needed
context.Books.Remove(book);                            // → Deleted
await context.SaveChangesAsync(ct);                    // one transaction, all of it`}
        />
        <p>
          Every tracked entity sits in exactly one of five states at any moment:{' '}
          <code>Unchanged</code> (loaded, untouched), <code>Modified</code> (a
          tracked property differs from its snapshot), <code>Added</code> (new,
          no row exists yet), <code>Deleted</code> (marked for removal, row
          still exists until save), or <code>Detached</code> (not tracked at
          all). Calling <code>SaveChangesAsync</code> walks every tracked
          entity, and for each one not <code>Unchanged</code>, generates the
          corresponding <code>INSERT</code>/<code>UPDATE</code>/
          <code>DELETE</code> — batched together and sent as one implicit
          transaction, so a failure partway through rolls the whole batch back
          rather than leaving the database half-written. That automatic wrapping
          is why explicit transactions in EF are the exception rather than the
          rule: you only reach for <code>BeginTransactionAsync</code> when you
          need atomicity spanning <em>multiple</em> <code>SaveChanges</code>{' '}
          calls, or when mixing EF&apos;s writes with raw ADO/Dapper commands
          that fall outside its own transaction.
        </p>
        <Cs
          code={`await using var tx = await context.Database.BeginTransactionAsync(ct);
try
{
    context.Members.Add(newMember);
    await context.SaveChangesAsync(ct);

    context.Loans.Add(new Loan { MemberId = newMember.Id, BookId = 3, DueOn = DateTime.UtcNow.AddDays(14) });
    await context.SaveChangesAsync(ct);

    await tx.CommitAsync(ct);
}
catch { await tx.RollbackAsync(ct); throw; }`}
        />

        <h3>Concurrency tokens</h3>
        <p>
          EF&apos;s default concurrency handling is <strong>optimistic</strong>{' '}
          — it assumes conflicts are rare and checks for them only at save time,
          rather than locking a row the moment it&apos;s read (that would be
          pessimistic concurrency, and it doesn&apos;t scale to a stateless web
          API where a &quot;read&quot; and its eventual &quot;write&quot; can be
          minutes apart across separate requests). A <code>[Timestamp]</code>/
          <code>RowVersion</code> column is a value the database itself
          increments on every write to that row. EF includes the version it
          originally read in the generated <code>UPDATE</code>&apos;s{' '}
          <code>WHERE</code> clause — effectively &quot;update this row, but
          only if it&apos;s still on the version I last saw.&quot; If another
          request updated the row in between, zero rows match the{' '}
          <code>WHERE</code> clause, the affected-row count comes back as zero,
          and EF surfaces that as a <code>DbUpdateConcurrencyException</code>{' '}
          instead of silently overwriting someone else&apos;s change.
        </p>
        <p>
          The library&apos;s version of that race: Moby-Dick has one copy. Two
          members load it, both see <code>CopiesAvailable = 1</code>, and both
          decrement it to 0. Without a concurrency token, both saves succeed and
          the library has lent out a copy it doesn&apos;t have. With one, the
          second save fails.
        </p>
        <Cs
          code={`public class Book
{
    public int CopiesAvailable { get; set; }

    [Timestamp]
    public byte[] RowVersion { get; set; } = default!;
}`}
        />
        <Cs
          code={`try { await context.SaveChangesAsync(ct); }
catch (DbUpdateConcurrencyException ex)
{
    // ex.Entries gives you the conflicting entry — reload, merge, or reject
    // (reload Moby-Dick, see 0 copies left, tell the member it's on loan)
}`}
        />
        <Callout>
          For a single counter like this one, a conditional bulk update avoids
          the race without any token at all:{' '}
          <code>
            Where(b =&gt; b.Id == id &amp;&amp; b.CopiesAvailable &gt;
            0).ExecuteUpdateAsync(...)
          </code>{' '}
          returns the number of rows changed — 0 means someone else got the last
          copy. See Bulk operations.
        </Callout>
        <Exercise
          id="ex-writing"
          prompt={
            <>
              Registering a member and creating their first loan uses two{' '}
              <code>SaveChangesAsync</code> calls, so you wrapped them in{' '}
              <code>BeginTransactionAsync</code>. Then you enabled{' '}
              <code>EnableRetryOnFailure</code>, and it started throwing an
              InvalidOperationException about user-initiated transactions. Why?
            </>
          }
        >
          <p>
            A retrying execution strategy can’t safely replay a transaction you
            began by hand, so EF refuses. Wrap the whole unit — begin, both
            saves, commit — in{' '}
            <code>
              context.Database.CreateExecutionStrategy().ExecuteAsync(...)
            </code>{' '}
            so a retry repeats all of it. (Or, better, add the loan through the
            member’s navigation and use a single <code>SaveChangesAsync</code>,
            which needs no explicit transaction at all.)
          </p>
        </Exercise>
      </Topic>

      <Topic
        id="owned"
        no="13"
        title="Complex types, JSON columns & converters"
      >
        <Tags level="Intermediate" badges={['EF Core 11']} />
        <p>For data that doesn&apos;t need its own identity.</p>

        <h3>Value objects: complex types vs owned types</h3>
        <p>
          A <strong>value object</strong> is data that&apos;s meaningful only as
          part of its parent and has no identity or lifecycle of its own. An{' '}
          <code>Address</code> isn&apos;t a thing you look up by its own ID; it
          only exists as &quot;this member&apos;s home address.&quot; EF can
          flatten it directly onto the <code>Members</code> table as ordinary
          columns (<code>HomeAddress_Street</code>,{' '}
          <code>HomeAddress_City</code>), so there&apos;s no join needed to read
          it — a query performance win as much as a modeling one. A loan&apos;s
          fine works the same way as a <code>Money</code> value object.
        </p>
        <p>
          EF has two ways to model this. <strong>Owned types</strong> (EF Core
          2) are secretly entity types with a hidden key, so they carry
          reference semantics and change-tracking quirks: you can&apos;t share
          one instance between two parents, and replacing one is tracked as a
          delete plus an insert. <strong>Complex types</strong> (EF Core 8,
          matured through 10 and 11) are true value types to EF — no hidden key,
          compared by value, assignable from a <code>record</code> or{' '}
          <code>struct</code>. Prefer complex types for new code.
        </p>
        <Cs
          code={`public record Address(string Street, string City);
public record struct Money(int AmountCents, string Currency);

public class Member { public Address HomeAddress { get; set; } = default!; }
public class Loan   { public Money Fine { get; set; } }

builder.Entity<Member>().ComplexProperty(m => m.HomeAddress);
builder.Entity<Loan>().ComplexProperty(l => l.Fine);

// EF Core 11: configure nested members with a plain lambda chain
builder.Entity<Member>()
    .Property(m => m.HomeAddress.City)   // no more ComplexProperty(...).Property(...)
    .HasMaxLength(100);`}
        />

        <h3>JSON columns</h3>
        <p>
          For data whose shape is genuinely document-like, such as the edition
          details for each book, map the complex type to a single JSON column.
          <code>ToJson()</code> works on single complex types and on{' '}
          <strong>complex collections</strong>; on SQL Server 2025 / Azure SQL
          it uses the native <code>json</code> data type.
        </p>
        <Cs
          code={`public record BookDetails(int Pages, string Publisher, string? Edition);
public record Edition(string Publisher, int Year, int Pages);

public class Book
{
    public BookDetails Details { get; set; } = default!;
    public List<Edition> Editions { get; set; } = [];
}

builder.Entity<Book>(b =>
{
    b.ComplexProperty(x => x.Details, d => d.ToJson());
    b.ComplexCollection(x => x.Editions, e => e.ToJson());
});

// queryable straight through the JSON column:
var longReads = await context.Books.Where(b => b.Details.Pages > 500).ToListAsync(ct);
var reprinted = await context.Books.Where(b => b.Editions.Any(e => e.Year > 2000)).ToListAsync(ct);`}
        />
        <p>
          Those queries translate to <code>JSON_VALUE</code>/
          <code>OPENJSON</code> under the hood. The trade-off against a real
          related table is the mirror image of the flattened case above: a JSON
          column skips the JOIN entirely by storing the whole nested structure
          as one blob, which is efficient when you always read it together with
          the parent and its internal shape genuinely varies row to row — but
          the database can no longer enforce referential integrity, uniqueness,
          or a type on any field inside that JSON the way it could on real
          columns. Reach for it when the nested data is genuinely
          document-shaped (variable, hierarchical, always read as a unit), not
          as a default substitute for a proper child table.
        </p>
        <Callout variant="warn">
          In EF Core 11, owned JSON <em>collections</em> without an explicit key
          (<code>OwnsMany(..., e =&gt; e.ToJson())</code>) produce an
          obsolescence warning. Switch them to{' '}
          <code>ComplexCollection(..., e =&gt; e.ToJson())</code> — the JSON
          stored in the column is the same, so no data migration is needed.
        </Callout>

        <h3>Primitive collections</h3>
        <p>
          A plain <code>List&lt;string&gt;</code> or <code>int[]</code> maps
          straight to a JSON column — no wrapper type needed — and stays
          queryable:
        </p>
        <Cs
          code={`public class Book { public List<string> Tags { get; set; } = []; }

var gothic = await context.Books.Where(b => b.Tags.Contains("gothic")).ToListAsync(ct);`}
        />

        <h3>Value converters</h3>
        <Cs
          code={`// MemberTier is an enum (Standard, Premium) — store it as readable text
builder.Entity<Member>()
    .Property(m => m.Tier)
    .HasConversion<string>();`}
        />
        <Exercise
          id="ex-owned"
          prompt={
            <>
              Should a member’s list of reading-challenge badges (name + date
              earned, never queried individually by ID, always shown together on
              the profile page) be a related table or a JSON complex collection?
              What about their loans?
            </>
          }
        >
          <p>
            Badges: a JSON complex collection — they’re document-shaped, owned
            by one member, and always read as a unit. Loans: a real table. They
            have their own identity, other rows reference them (fines,
            reminders), you query them across members (&quot;all overdue
            loans&quot;), and you want the database enforcing their foreign
            keys.
          </p>
        </Exercise>
      </Topic>

      <Topic id="bulk" no="14" title="Bulk operations">
        <Tags level="Intermediate" />
        <p>No more loop-and-SaveChanges.</p>
        <p>
          Every other write path in this walkthrough follows the same three-step
          cost: load entities into memory, let the change tracker snapshot them,
          then generate one <code>UPDATE</code>/<code>DELETE</code> per row when
          you save. For a bulk operation touching thousands of rows, all three
          of those steps are pure waste — you never actually need the row&apos;s
          data in memory, you just need the database to change it.{' '}
          <code>ExecuteUpdateAsync</code>/<code>ExecuteDeleteAsync</code> skip
          straight to generating a single set-based SQL statement (one{' '}
          <code>UPDATE ... WHERE ...</code> covering every matching row at once)
          and send it directly, bypassing the change tracker entirely — no
          entities loaded, no snapshots taken, no per-row round trip. The
          nightly overdue-fines run is the textbook case:
        </p>
        <Cs
          code={`// Nightly: add the 25-cent daily fine to every overdue loan
await context.Loans
    .Where(l => l.ReturnedOn == null && l.DueOn < today)
    .ExecuteUpdateAsync(setters => setters
        .SetProperty(l => l.FineCents, l => l.FineCents + 25), ct);

await context.Reservations
    .Where(r => r.Status == "Cancelled" && r.CreatedAt < cutoff)
    .ExecuteDeleteAsync(ct);`}
        />
        <h4>Conditional setters</h4>
        <p>
          The setters argument is a regular lambda, so you can add setters
          conditionally with ordinary C# control flow:
        </p>
        <Cs
          code={`await context.Books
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
          SQL. You can branch on <em>which</em> setters to add, but you
          can&apos;t call arbitrary C# methods per row. Bulk operations also
          bypass the change tracker — already-tracked entities in the same
          context won&apos;t see the change until you reload them.
        </Callout>
        <Callout>
          <code>ExecuteUpdateAsync</code> also reaches into JSON-mapped complex
          types: bulk-patch a nested JSON field such as{' '}
          <code>b.Details.Publisher</code> without round-tripping full entities.
        </Callout>
        <Exercise
          id="ex-bulk"
          prompt={
            <>
              Write a single statement that withdraws every book with zero
              copies that hasn’t been borrowed since 2020. Assume{' '}
              <code>Book.Loans</code> is a navigation.
            </>
          }
        >
          <Cs
            code={`await context.Books
    .Where(b => b.CopiesAvailable == 0
             && !b.Loans.Any(l => l.BorrowedOn >= new DateTime(2020, 1, 1)))
    .ExecuteUpdateAsync(s => s.SetProperty(b => b.IsWithdrawn, true), ct);`}
          />
          <p>
            The <code>Any</code> becomes a <code>NOT EXISTS</code> subquery
            inside the one <code>UPDATE</code>.
          </p>
        </Exercise>
      </Topic>

      <Topic id="rawsql" no="15" title="Raw SQL, stored procedures & functions">
        <Tags level="Intermediate" />
        <p>Dropping to SQL when LINQ isn&apos;t the right tool.</p>

        <h3>Raw SQL queries</h3>
        <p>
          LINQ-to-SQL translation covers the vast majority of queries, but not
          every SQL feature has a LINQ equivalent EF can generate — a
          vendor-specific hint, a recursive CTE, a query already hand-tuned by a
          DBA. <code>FromSql</code> is the escape hatch: it hands EF a literal
          SQL string to run as the base query, but the result still comes back
          as tracked or untracked <code>Book</code> entities, and — critically —
          further LINQ operators chained after it still compose and get appended
          as real SQL, not evaluated client-side. Always use the interpolated
          forms (<code>FromSql</code>, <code>ExecuteSqlAsync</code>) over{' '}
          <code>FromSqlRaw</code> with manual concatenation — the interpolated
          forms parameterize automatically and are SQL-injection-safe by
          construction:
        </p>
        <Cs
          code={`int minCopies = 1;
var books = await context.Books
    .FromSql($"SELECT * FROM Books WHERE CopiesAvailable >= {minCopies}")
    .Where(b => !b.IsWithdrawn)   // still composes with LINQ afterward
    .ToListAsync(ct);`}
        />

        <h3>Unmapped result types</h3>
        <p>
          <code>Database.SqlQuery&lt;T&gt;</code> returns any shape — no{' '}
          <code>DbSet</code> or keyless entity registration required:
        </p>
        <Cs
          code={`var rows = await context.Database
    .SqlQuery<MostBorrowedRow>($"SELECT Title, COUNT(*) AS TimesBorrowed FROM ...")
    .ToListAsync(ct);`}
        />

        <h3>Raw SQL commands</h3>
        <Cs
          code={`await context.Database.ExecuteSqlAsync(
    $"UPDATE Loans SET FineCents = 0 WHERE MemberId = {memberId}", ct);`}
        />

        <h3>Stored procedures</h3>
        <p>
          For reads, call them the same way as raw SQL. For writes, EF Core 7+
          can map a stored procedure directly as the entity&apos;s
          insert/update/delete operation:
        </p>
        <Cs
          code={`builder.Entity<Book>()
    .InsertUsingStoredProcedure("Book_Insert", spb => spb
        .HasParameter(b => b.Title)
        .HasResultColumn(b => b.Id));`}
        />

        <h3>Database functions</h3>
        <p>
          Map a scalar or table-valued SQL function so it can be called from
          LINQ — EF translates the call instead of pulling data client-side to
          compute it:
        </p>
        <Cs
          code={`public IQueryable<Loan> ActiveLoansForMember(int memberId)
    => FromExpression(() => ActiveLoansForMember(memberId));

builder.HasDbFunction(typeof(LibraryDbContext)
    .GetMethod(nameof(ActiveLoansForMember))!);`}
        />
        <p>
          Built-in translations live under <code>EF.Functions</code> —{' '}
          <code>EF.Functions.Like</code>, <code>EF.Functions.DateDiffDay</code>,
          and friends, for provider-specific SQL that LINQ has no native
          operator for.
        </p>
        <Exercise
          id="ex-rawsql"
          prompt={
            <>
              A teammate writes{' '}
              <code>
                FromSqlRaw(&quot;SELECT * FROM Books WHERE Title = &apos;&quot;
                + title + &quot;&apos;&quot;)
              </code>
              . What’s wrong, and what’s the one-word fix?
            </>
          }
        >
          <p>
            It’s SQL injection: a title like{' '}
            <code>&apos;; DROP TABLE Loans; --</code> runs as SQL. Use{' '}
            <code>FromSql</code> with an interpolated string —{' '}
            <code>
              FromSql($&quot;SELECT * FROM Books WHERE Title = {'{'}title{'}'}
              &quot;)
            </code>{' '}
            — and EF sends <code>title</code> as a parameter, never as SQL text.
          </p>
        </Exercise>
      </Topic>

      <Topic id="search" no="16" title="Full-text, JSON & vector search">
        <Tags level="Advanced" badges={['EF Core 11']} />
        <p>
          <code>Title.Contains(term)</code> becomes{' '}
          <code>LIKE &apos;%term%&apos;</code>, which can&apos;t use an index
          and knows nothing about word forms or relevance. Once the catalog
          search box matters, reach for the database&apos;s real search features
          — EF Core 11 can now model and query all of them.
        </p>

        <h4>Full-text search with ranking (EF Core 11)</h4>
        <p>
          SQL Server full-text indexes understand words, stemming, and
          relevance. EF Core 11 can create the catalog and index from your model
          (so migrations manage them) and query the ranked{' '}
          <code>FREETEXTTABLE</code>/<code>CONTAINSTABLE</code> functions:
        </p>
        <Cs
          code={`modelBuilder.HasFullTextCatalog("ftCatalog");          // migrations create the catalog + index
modelBuilder.Entity<Book>()
    .HasFullTextIndex(b => b.Summary)
    .UseKeyIndex("PK_Books")
    .UseCatalog("ftCatalog");

var hits = await context.Books
    .FreeTextTable("obsessive whale hunt", b => b.Summary)
    .OrderByDescending(r => r.Rank)
    .Take(10)
    .Select(r => r.Value)
    .ToListAsync(ct);`}
        />

        <h4>JSON queries on SQL Server 2025 (EF Core 11)</h4>
        <Cs
          code={`// target SQL Server 2025 and Contains() over a JSON primitive collection becomes
// JSON_CONTAINS, which can use a JSON index
options.UseSqlServer(connectionString, sql => sql.UseCompatibilityLevel(170));

var gothic = await context.Books.Where(b => b.Tags.Contains("gothic")).ToListAsync(ct);

// does this JSON document have the path at all?
var withEdition = context.Books.Where(b => EF.Functions.JsonPathExists(b.RawMetadata, "$.edition"));`}
        />

        <h4>
          Vector search: &quot;readers who liked Dracula also liked…&quot;
        </h4>
        <p>
          An embedding model turns each book summary into a vector of floats;
          books with similar meaning end up close together. EF maps{' '}
          <code>SqlVector&lt;float&gt;</code> to SQL Server&apos;s{' '}
          <code>vector</code> type and translates exact distance calculations:
        </p>
        <Cs
          code={`public class Book
{
    [Column(TypeName = "vector(1536)")]
    public SqlVector<float> SummaryEmbedding { get; set; }
}

var similar = await context.Books
    .OrderBy(b => EF.Functions.VectorDistance("cosine", b.SummaryEmbedding, draculaEmbedding))
    .Take(5)
    .Select(b => b.Title)
    .ToListAsync(ct);`}
        />
        <Callout variant="warn">
          <code>VectorDistance</code> compares against every row — fine for a
          library catalog, slow for millions of documents. EF Core 11 adds
          vector indexes and approximate <code>VectorSearch()</code> for that
          scale, but both are still <strong>experimental</strong>: expect API
          changes and suppress the diagnostic deliberately, not globally.
        </Callout>
        <Exercise
          id="ex-search"
          prompt={
            <>
              A member searches the catalog for &quot;whaling&quot;. Why might{' '}
              <code>Summary.Contains(&quot;whaling&quot;)</code> miss{' '}
              <em>Moby-Dick</em> while <code>FreeTextTable</code> finds it?
            </>
          }
        >
          <p>
            <code>Contains</code> becomes a literal <code>LIKE</code> substring
            match, so a summary that says &quot;whale hunt&quot; or
            &quot;whaler&quot; never matches &quot;whaling.&quot;{' '}
            <code>FREETEXT</code> matches on word stems and inflectional forms,
            and ranks results by relevance — and it uses the full-text index
            instead of scanning every row.
          </p>
        </Exercise>
      </Topic>

      <Topic id="disconnected" no="17" title="Disconnected entities">
        <Tags level="Intermediate" />
        <p>The pattern behind almost every Web API PUT endpoint.</p>
        <p>
          Writing data laid out the five change-tracker states — this chapter is
          really about the boundary between <code>Detached</code> and the rest
          of them. An entity that arrives from an HTTP request body was
          deserialized by ASP.NET Core&apos;s model binder, not loaded by any{' '}
          <code>DbContext</code> — it has real property values but no tracking
          history, no snapshot to compare against, and EF has no idea whether it
          represents something that already exists in the database or something
          brand new. It&apos;s <strong>detached</strong>, and the only way to
          make EF act on it is to explicitly attach it and tell EF what state to
          treat it as — that&apos;s what <code>Update()</code> is a shortcut
          for: attach, then mark every property <code>Modified</code>.
        </p>
        <Cs
          code={`[HttpPut("{id}")]
public async Task<IActionResult> UpdateBook(int id, Book incoming, CancellationToken ct)
{
    incoming.Id = id;
    context.Books.Update(incoming);   // Attach + mark every property Modified
    await context.SaveChangesAsync(ct);
    return NoContent();
}`}
        />
        <Callout variant="warn">
          <code>Update()</code> marks <em>every</em> property Modified, even
          ones the client didn&apos;t actually change — fine for a full replace,
          wrong for a partial one. For partial updates, either fetch-then-map
          onto a tracked entity, or set individual properties as Modified with{' '}
          <code>
            context.Entry(incoming).Property(x =&gt; x.Title).IsModified = true
          </code>
          . In real APIs, bind to a DTO rather than the entity, so a client
          can&apos;t overwrite columns it was never meant to touch.
        </Callout>
      </Topic>

      <ModuleTitle>Module 4 — Cross-cutting concerns</ModuleTitle>

      <Topic
        id="advanced"
        no="18"
        title="Filters, interceptors, compiled queries"
      >
        <Tags level="Advanced" />
        <p>Cross-cutting behavior applied globally, not per query.</p>

        <h3>Global query filters</h3>
        <p>
          A global query filter is a <code>Where</code> clause EF appends to{' '}
          <em>every</em> generated query against that entity type — including
          ones reached indirectly through a navigation property, without you
          writing the condition each time. Mechanically, it&apos;s applied at
          the point where EF turns your expression tree into SQL, so it&apos;s
          invisible in the C# you write but present in every query that gets
          sent. That&apos;s exactly what makes it the standard soft-delete
          mechanism: it&apos;s the one place to guarantee a withdrawn book never
          leaks into a result set, instead of trusting every query author to
          remember to add <code>Where(b =&gt; !b.IsWithdrawn)</code> by hand.
        </p>
        <Cs
          code={`builder.Entity<Book>().HasQueryFilter(b => !b.IsWithdrawn);`}
        />
        <p>
          Bypass with <code>.IgnoreQueryFilters()</code>. Give filters{' '}
          <strong>names</strong> and an entity can have several, each toggled
          independently instead of all-or-nothing:
        </p>
        <Cs
          code={`builder.Entity<Book>()
    .HasQueryFilter("SoftDelete", b => !b.IsWithdrawn)
    .HasQueryFilter("Branch", b => b.BranchId == _currentBranchId);

// admin "recycle bin" view: show withdrawn books, but still only this branch's
var bin = context.Books.IgnoreQueryFilters(["SoftDelete"]);`}
        />

        <h3>Interceptors</h3>
        <p>
          An interceptor plugs into a specific point in EF&apos;s internal
          pipeline — before/after <code>SaveChanges</code>, before/after a
          command is executed against the database, when a connection opens —
          and lets you observe or modify what&apos;s about to happen.{' '}
          <code>SaveChangesInterceptor</code> in particular runs inside the same
          save operation as the entities being persisted, which is what makes it
          the right tool for cross-cutting concerns like audit stamping: it sees
          every tracked entity about to be saved, in one place, regardless of
          which code path triggered the save.
        </p>
        <Cs
          code={`public class AuditInterceptor : SaveChangesInterceptor
{
    public override ValueTask<InterceptionResult<int>> SavingChangesAsync(
        DbContextEventData eventData, InterceptionResult<int> result, CancellationToken ct = default)
    {
        foreach (var entry in eventData.Context!.ChangeTracker.Entries<Loan>())
            if (entry.State == EntityState.Added)
                entry.Property("CreatedAt").CurrentValue = DateTime.UtcNow;

        return base.SavingChangesAsync(eventData, result, ct);
    }
}
// options.AddInterceptors(new AuditInterceptor())`}
        />

        <h3>Compiled queries</h3>
        <p>
          Translating a LINQ expression tree into SQL isn&apos;t free — EF has
          to walk the tree, resolve the model metadata, and build the SQL
          string. It caches that translation keyed by the query&apos;s shape, so
          the second time an identical query shape runs, translation is mostly
          skipped already. A compiled query goes one step further: it does that
          translation once, explicitly, ahead of time, and reuses the compiled
          delegate directly rather than going through the cache lookup at all.
          The saving is real but small per call — this is for measured hot paths
          only, like the catalog search box — EF&apos;s own query caching
          already avoids re-parsing identical shapes, so this isn&apos;t a
          default reach:
        </p>
        <Cs
          code={`private static readonly Func<LibraryDbContext, string, IAsyncEnumerable<Book>> SearchBooks =
    EF.CompileAsyncQuery((LibraryDbContext ctx, string term) =>
        ctx.Books.Where(b => b.Title.Contains(term)));`}
        />
        <Exercise
          id="ex-advanced"
          prompt={
            <>
              With the two named filters above, write the query for a
              cross-branch report that should include withdrawn books from every
              branch. Then: which filters does <code>IgnoreQueryFilters()</code>{' '}
              with no arguments turn off?
            </>
          }
        >
          <p>
            <code>
              context.Books.IgnoreQueryFilters([&quot;SoftDelete&quot;,
              &quot;Branch&quot;])
            </code>
            . With no arguments, <code>IgnoreQueryFilters()</code> turns off{' '}
            <em>every</em> filter on the entity, named or not — which is exactly
            the over-broad switch named filters were added to avoid.
          </p>
        </Exercise>
      </Topic>

      <Topic id="pooling" no="19" title="Pooling & connection resiliency">
        <Tags level="Advanced" />
        <p>Two production concerns that rarely show up in tutorials.</p>

        <h3>DbContext pooling</h3>
        <p>
          Normally, <code>AddDbContext</code>&apos;s Scoped registration means a
          fresh <code>DbContext</code> — and everything inside it (the change
          tracker, its internal caches) — is allocated on every single request
          and garbage-collected at the end of it. Under high request volume,
          that&apos;s a lot of allocation churn for objects that are
          structurally identical request to request. Pooling keeps a fixed-size
          pool of already-constructed context instances around; instead of
          allocating new, a request borrows one, and EF resets its internal
          state (clears the change tracker, discards tracked entities) before
          handing it back to the pool at the end of the request rather than
          discarding it. The gain is avoided allocation and construction
          overhead, not avoided work — every query still runs the same way.
        </p>
        <Cs
          code={`builder.Services.AddDbContextPool<LibraryDbContext>(options =>
    options.UseSqlServer(connectionString), poolSize: 128);`}
        />
        <Callout>
          Pooling is incompatible with constructor logic that captures
          per-request state — anything injected into the context&apos;s
          constructor gets reused across requests too. Keep pooled contexts
          stateless beyond the connection itself.
        </Callout>

        <h3>Connection resiliency</h3>
        <p>
          A cloud database connection fails transiently for reasons that have
          nothing to do with your query — a load balancer failing over, a brief
          network blip, Azure SQL&apos;s own throttling under load — and
          immediately surfacing that as a 500 to the caller is often just wrong:
          the exact same request, retried a moment later, would have succeeded.{' '}
          <code>EnableRetryOnFailure</code> wraps EF&apos;s database calls in an{' '}
          <strong>execution strategy</strong> that detects exceptions known to
          be transient (via the provider&apos;s own classification of which SQL
          error codes mean &quot;retry me&quot; versus &quot;this is a real
          error&quot;) and automatically retries with backoff before giving up
          and propagating the exception.
        </p>
        <Cs
          code={`options.UseSqlServer(connectionString,
    sql => sql.EnableRetryOnFailure(maxRetryCount: 3));`}
        />
        <Callout variant="warn">
          Retry-on-failure and manual transactions don&apos;t mix by default — a
          retried operation inside a hand-rolled transaction can partially
          replay, because the transaction itself might have partially committed
          before the connection dropped. Use EF&apos;s{' '}
          <code>CreateExecutionStrategy()</code> to wrap multi-step
          transactional code safely when retries are enabled — it retries the{' '}
          <em>whole</em> unit (begin transaction through commit) as one atomic
          attempt, rather than resuming mid-transaction.
        </Callout>
        <Cs
          code={`var strategy = context.Database.CreateExecutionStrategy();
await strategy.ExecuteAsync(async () =>
{
    await using var tx = await context.Database.BeginTransactionAsync(ct);
    // ... both SaveChangesAsync calls ...
    await tx.CommitAsync(ct);
});`}
        />
      </Topic>

      <Topic id="logging" no="20" title="Logging & diagnostics">
        <Tags level="Intermediate" />
        <p>Seeing the SQL EF actually generates.</p>
        <p>
          Everything up to this point has described what EF <em>should</em>{' '}
          generate — logging is how you confirm what it actually generated,
          which matters because the translation from LINQ to SQL isn&apos;t
          always the SQL you&apos;d have hand-written. EF&apos;s logging hooks
          into the same diagnostic events ASP.NET Core&apos;s own logging
          infrastructure uses, so it shows up through the standard{' '}
          <code>ILogger</code> pipeline in a full app, or through a direct
          callback like <code>LogTo</code> for quick standalone debugging.
        </p>
        <Cs
          code={`options.UseSqlServer(connectionString)
       .LogTo(Console.WriteLine, LogLevel.Information)
       .EnableSensitiveDataLogging();   // logs parameter values — dev only, never prod`}
        />
        <p>
          <code>EnableSensitiveDataLogging()</code> includes actual parameter
          values in the log output, which is exactly what you want while
          debugging and exactly what you don&apos;t want writing PII to a
          production log sink. Constants that EF inlines directly into the SQL
          text are redacted from logs too, unless sensitive-data logging is on.
        </p>
        <p>
          To see the SQL for one query without running it, call{' '}
          <code>ToQueryString()</code> on the <code>IQueryable</code> — handy in
          a unit test or the debugger.
        </p>

        <h3>Query tags</h3>
        <p>
          A production app generates hundreds of structurally different queries,
          and by the time one shows up in a database profiler or a slow-query
          report, all the C# context that produced it is gone — SQL Server just
          sees a <code>SELECT</code> with no indication of which LINQ query, in
          which controller action, generated it. <code>TagWith</code> injects a
          literal SQL comment into the generated query text, so that context
          survives all the way to the database&apos;s own tooling:
        </p>
        <Cs
          code={`var books = await context.Books
    .TagWith("BooksList: available books by title")
    .Where(b => b.CopiesAvailable > 0)
    .OrderBy(b => b.Title)
    .ToListAsync(ct);`}
        />
        <Callout>
          In production, prefer the OpenTelemetry route: EF and SqlClient emit
          activities and metrics, so each query shows up as a span with its
          duration inside the request trace — no log scraping needed.
        </Callout>
      </Topic>

      <Topic id="tenancy" no="21" title="Multi-tenancy patterns">
        <Tags level="Advanced" />
        <p>One codebase, many branches.</p>
        <p>
          Multi-tenancy just means several logically separate customers sharing
          one deployed application — and the question is entirely where the
          isolation between them lives: inside application logic (rows tagged by
          tenant), or pushed down to infrastructure (separate databases
          entirely). Treat each Maple Street branch — Downtown (id 1) and
          Riverside (id 2) — as a tenant. Two common shapes, in order of how
          much isolation they buy you:
        </p>
        <ul>
          <li>
            <strong>Shared database, discriminator column</strong> — every table
            gets a <code>BranchId</code>, enforced by a global query filter so
            branch isolation can&apos;t be forgotten in a one-off query.
          </li>
          <li>
            <strong>Database-per-tenant</strong> — a separate connection string
            per branch, resolved at <code>DbContext</code> construction time,
            usually via <code>IDbContextFactory&lt;T&gt;</code> plus a
            per-request tenant resolver.
          </li>
        </ul>
        <Cs
          code={`public class LibraryDbContext(DbContextOptions<LibraryDbContext> options, ICurrentBranch branch)
    : DbContext(options)
{
    protected override void OnModelCreating(ModelBuilder builder)
    {
        // reference the context's member, not a captured local,
        // so the filter reads the CURRENT request's branch every time
        builder.Entity<Book>()
            .HasQueryFilter("Branch", b => b.BranchId == branch.Id);
    }
}`}
        />
        <p>
          Making it a <em>named</em> filter means the &quot;search all
          branches&quot; screen can switch off just the branch filter while
          soft-delete stays on.
        </p>
        <Callout variant="warn">
          A global filter is the safety net, not the whole strategy —{' '}
          <code>ExecuteUpdateAsync</code>/<code>ExecuteDeleteAsync</code> and
          raw SQL both bypass query filters, so bulk operations need the branch
          condition written in by hand. And with context pooling, the tenant
          must be resolved per request, not captured in the pooled instance.
        </Callout>
      </Topic>

      <ModuleTitle>Module 5 — Ecosystem & practice</ModuleTitle>

      <Topic id="whatsnew" no="22" title="Version history: EF Core 8 → 11">
        <Tags level="Intermediate" badges={['EF Core 11']} />
        <p>
          EF Core follows .NET&apos;s own annual release cadence — a new major
          version each November, tracking the paired .NET runtime, and each EF
          Core version requires its .NET version. Even-numbered releases are{' '}
          <strong>LTS</strong> (three years of support); odd-numbered releases
          are <strong>STS</strong>, now supported for 24 months. That puts EF
          Core 10 (LTS) and EF Core 11 (STS) on the same end date.
        </p>
        <RefTable
          headers={['Version', 'Ships with', 'Supported until']}
          rows={[
            ['EF Core 8', '.NET 8 (LTS)', 'Ended November 10, 2026'],
            ['EF Core 9', '.NET 9 (STS)', 'Ended November 10, 2026'],
            ['EF Core 10', '.NET 10 (LTS)', 'November 2028'],
            [
              <strong>EF Core 11</strong>,
              <strong>.NET 11 (STS)</strong>,
              <strong>November 2028</strong>,
            ],
          ]}
        />
        <h4>Where each feature came from</h4>
        <RefTable
          headers={['Feature', 'Version', 'What it does']}
          rows={[
            [
              <>
                <code>FullJoin</code>, <code>MaxBy</code>/<code>MinBy</code>
              </>,
              'EF11',
              'Full outer joins for reconciliation; fetch the row with the max/min value in one query.',
            ],
            [
              'Full-text search mapping',
              'EF11',
              <>
                Catalogs and indexes in migrations; ranked{' '}
                <code>FreeTextTable</code>/<code>ContainsTable</code> queries.
              </>,
            ],
            [
              'Complex-type keys, indexes & lambda chaining',
              'EF11',
              <>
                <code>Property(b =&gt; b.Details.Publisher)</code>, and indexes
                on it.
              </>,
            ],
            [
              'Migration tooling',
              'EF11',
              <>
                <code>update --add</code>, <code>remove --offline</code>,
                snapshot conflicts, <code>dotnet-ef.json</code>.
              </>,
            ],
            [
              'Automatic AOT artifacts',
              'EF11',
              <>
                <code>PublishAot</code> generates the compiled model and
                precompiled queries.
              </>,
            ],
            [
              <>
                <code>LeftJoin</code> / <code>RightJoin</code>
              </>,
              'EF10',
              'Native LINQ operators — no more GroupJoin + SelectMany + DefaultIfEmpty for a left join.',
            ],
            [
              'Named query filters',
              'EF10',
              'Multiple independently-toggleable filters per entity.',
            ],
            [
              'Complex types in JSON, complex collections',
              'EF10',
              <>
                <code>ComplexProperty(..., c =&gt; c.ToJson())</code> and{' '}
                <code>ComplexCollection</code>; native <code>json</code> type on
                SQL Server 2025.
              </>,
            ],
            [
              <code>ExecuteUpdateAsync</code>,
              'EF10',
              'Regular-lambda setters, and bulk-patching nested JSON data.',
            ],
            [
              'Vector search',
              'EF10',
              <>
                <code>SqlVector&lt;float&gt;</code> and{' '}
                <code>VectorDistance</code> against SQL Server 2025 / Azure SQL.
              </>,
            ],
            [
              <>
                <code>UseSeeding</code> / <code>UseAsyncSeeding</code>
              </>,
              'EF9',
              'Imperative seeding that runs with migrations and EnsureCreated.',
            ],
            [
              'Complex types',
              'EF8',
              'Value objects with no hidden key — the modern replacement for owned types.',
            ],
            [
              'Primitive collections',
              'EF8',
              <>
                <code>List&lt;string&gt;</code> or <code>int[]</code> mapped
                directly to a column, JSON-backed.
              </>,
            ],
            [
              'Temporal tables',
              'EF Core 6',
              'System-versioned tables for point-in-time history queries. EF11 lets the period columns be regular CLR properties.',
            ],
          ]}
        />
        <Cs
          code={`builder.Entity<Book>().ToTable(b => b.IsTemporal());
// what did the catalog look like at the start of the year?
var then = await context.Books.TemporalAsOf(new DateTime(2026, 1, 1)).ToListAsync(ct);`}
        />
      </Topic>

      <Topic id="testing" no="23" title="Testing">
        <Tags level="Intermediate" badges={['EF Core 11']} />
        <p>
          Three tiers, roughly in order of realism versus speed. The things
          worth testing here are the borrowing rules: the 5-loan limit, the
          14-day (28 for premium) loan period, and that borrowing the last copy
          of Moby-Dick leaves <code>CopiesAvailable</code> at 0.
        </p>
        <ul>
          <li>
            <strong>InMemory provider</strong> — fastest, but not a relational
            database: no real constraint enforcement, no transaction semantics.
            The EF team itself discourages it for testing; treat it as a smoke
            test at most.
          </li>
          <li>
            <strong>SQLite in-memory</strong> — a real relational engine, closer
            behavior, still fast. Good middle ground.
          </li>
          <li>
            <strong>Testcontainers</strong> — a real SQL Server (or Postgres) in
            Docker. Slower, but what actually runs in production — catches
            provider-specific SQL translation issues the other two can&apos;t.
          </li>
        </ul>
        <p>
          The reason these three genuinely differ in what bugs they catch comes
          back to how EF&apos;s job is translating LINQ into{' '}
          <em>provider-specific</em> SQL. The InMemory provider doesn&apos;t
          translate to SQL at all — it evaluates queries directly against .NET
          collections in memory, which means a query that only works by accident
          of LINQ-to-Objects semantics can pass against InMemory and then fail
          against a real database, and a constraint violation (a unique index, a
          FK) that SQL Server would reject silently succeeds. SQLite and
          Testcontainers both go through the real translation-to-SQL pipeline,
          so they&apos;ll catch what InMemory can&apos;t — the difference
          between them is only how close their SQL dialect and feature set are
          to what production actually runs.
        </p>
        <h4>Integration tests with a real SQL Server (xUnit v3)</h4>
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
}`}
        />
        <Callout>
          Running migrations (not <code>EnsureCreated</code>) in the fixture
          means the tests also prove your migrations apply cleanly. Reset data
          between tests with a tool like Respawn, or wrap each test in a
          transaction you roll back.
        </Callout>
        <Exercise
          id="ex-testing"
          prompt={
            <>
              A unique index on <code>Book.Isbn</code> should make adding a
              duplicate ISBN fail. The test passes against SQL Server but fails
              (no exception) against the InMemory provider. Which result do you
              trust?
            </>
          }
        >
          <p>
            SQL Server’s. The InMemory provider doesn’t enforce unique indexes
            at all, so the &quot;failure&quot; is the provider lying, not your
            code. That’s the whole argument for testing persistence rules
            against SQLite or, better, the real engine in a container.
          </p>
        </Exercise>
      </Topic>

      <Topic id="performance" no="24" title="Performance checklist & pitfalls">
        <Tags level="Intermediate" />
        <p>Everything above, condensed into what to actually do.</p>
        <ul>
          <li>
            Default to <code>AsNoTracking()</code> for reads; only track what
            you&apos;ll <code>SaveChanges</code>.
          </li>
          <li>
            Project with <code>Select</code> instead of pulling full entities
            when you don&apos;t need every column.
          </li>
          <li>
            <code>Include</code> plus multiple collections →{' '}
            <code>AsSplitQuery()</code> to dodge cartesian explosion — and on EF
            Core 11, handle <code>DbQueryConcurrencyException</code>.
          </li>
          <li>
            Avoid lazy loading in web APIs — it hides N+1 behind an
            innocent-looking property access.
          </li>
          <li>
            Bulk mutation → <code>ExecuteUpdateAsync</code>/
            <code>ExecuteDeleteAsync</code>, not load-loop-SaveChanges.
          </li>
          <li>
            Pass a <code>CancellationToken</code> to every async call, so a
            disconnected client cancels its query.
          </li>
          <li>
            One <code>DbContext</code> per request (scoped);{' '}
            <code>IDbContextFactory&lt;T&gt;</code> for anything parallel.
          </li>
          <li>
            Search with full-text indexes, not <code>Contains</code> →{' '}
            <code>LIKE &apos;%term%&apos;</code>, once the table is big.
          </li>
          <li>
            Set <code>UseCompatibilityLevel</code> to match your real SQL
            Server, so EF emits the best SQL that server supports.
          </li>
          <li>Don&apos;t hand-edit the migrations snapshot.</li>
          <li>
            <code>HasQueryFilter</code> is silent — document soft-delete filters
            clearly, or a teammate loses an hour to a &quot;missing&quot;
            withdrawn book.
          </li>
          <li>
            InMemory tests passing ≠ your SQL actually works — verify
            query-shape-sensitive logic against SQLite or Testcontainers.
          </li>
          <li>
            Upgrading is a performance item too: EF Core 11&apos;s pruned joins
            and dropped redundant <code>ORDER BY</code>/<code>CAST</code>s speed
            up existing queries with no code changes.
          </li>
        </ul>
      </Topic>

      <Topic id="aot" no="25" title="Compiled models & Native AOT">
        <Tags level="Advanced" badges={['EF Core 11']} />
        <p>
          At startup, EF builds the model by running conventions, scanning your
          entity types with reflection, and executing{' '}
          <code>OnModelCreating</code>. For a library-sized model that takes
          milliseconds; for a model with hundreds of entity types it can take
          seconds, on every cold start. A <strong>compiled model</strong> moves
          that work to build time: <code>dotnet ef dbcontext optimize</code>{' '}
          generates C# source that constructs the finished model directly.
        </p>
        <p>
          <strong>Native AOT</strong> goes further. An AOT-published app has no
          JIT and only limited reflection, so EF can&apos;t build the model or
          translate LINQ at run time at all. It needs both the compiled model
          and <strong>precompiled queries</strong>: SQL and materializer code
          generated at publish time for every query EF can find in your code.
        </p>
        <Code
          html={`&lt;PropertyGroup&gt;
  &lt;PublishAot&gt;true&lt;/PublishAot&gt;
  <span class="cm">&lt;!-- EF Core 11: that's it. Publishing now generates the compiled model
       and precompiled queries automatically. --&gt;</span>
&lt;/PropertyGroup&gt;`}
        />
        <Callout variant="new">
          <strong>EF Core 11:</strong> setting <code>PublishAot</code> generates
          the compiled model and precompiled queries during publish — no manual{' '}
          <code>dbcontext optimize</code> step to forget. The old{' '}
          <code>EFOptimizeContext</code> MSBuild property is gone. Use{' '}
          <code>EFScaffoldModelStage</code> /{' '}
          <code>EFPrecompileQueriesStage</code> if you need control over when
          each runs.
        </Callout>
        <Callout variant="warn">
          Precompiled queries only cover queries EF can find statically.
          Dynamically composed queries (a <code>Where</code> added only when a
          filter is set, built in a helper method) may not be precompiled and
          will fail at run time under AOT. Treat every trimming/AOT warning as a
          bug, and test the published binary, not just <code>dotnet run</code>.
        </Callout>
        <p>
          Not every app needs this. AOT shines for high-density microservices
          and serverless functions where startup time and memory translate
          directly to cost; a typical internal API gets little benefit for the
          extra constraints. A compiled model on its own, without AOT, is a
          cheap startup win for very large models.
        </p>
      </Topic>

      <Topic id="tooling" no="26" title="Seeding & design-time tooling">
        <Tags level="Intermediate" badges={['EF Core 11']} />
        <p>Getting data and migrations working outside the running app.</p>

        <h3>Seeding — two approaches</h3>
        <p>
          Both approaches solve the same problem — getting known baseline data
          into a database — but at different points in the app&apos;s lifecycle
          and for different kinds of data. <code>HasData</code> (seen in
          Migrations) bakes static rows into migration files.{' '}
          <code>UseSeeding</code>/<code>UseAsyncSeeding</code> run imperative
          seeding logic that runs via <code>dotnet ef database update</code>,{' '}
          <code>Migrate()</code>, or <code>EnsureCreated</code>, without needing
          a migration for every data change:
        </p>
        <Cs
          code={`options.UseSqlServer(connectionString)
       .UseAsyncSeeding(async (context, _, ct) =>
       {
           if (!await context.Set<Genre>().AnyAsync(ct))
               context.Set<Genre>().Add(new Genre { Name = "Fiction" });
           await context.SaveChangesAsync(ct);
       });`}
        />

        <h3>Design-time DbContext factory</h3>
        <p>
          Running <code>dotnet ef migrations add</code> needs a real instance of
          your <code>DbContext</code> to inspect its model — but that instance
          is normally constructed by ASP.NET Core&apos;s DI container at app
          startup, which the CLI tool never runs. Ordinarily EF works around
          this by finding your app&apos;s own startup code and invoking it
          directly, which is why <code>dotnet ef</code> usually &quot;just
          works&quot; without any extra setup — but that only succeeds if your
          app&apos;s DI configuration can run standalone, outside a real HTTP
          request, with no missing configuration or external dependencies. When{' '}
          <code>dotnet ef</code> can&apos;t construct your context — it needs
          config that only exists at app startup — implement this so tooling can
          create one on its own terms:
        </p>
        <Cs
          code={`public class LibraryDbContextFactory : IDesignTimeDbContextFactory<LibraryDbContext>
{
    public LibraryDbContext CreateDbContext(string[] args)
    {
        var options = new DbContextOptionsBuilder<LibraryDbContext>()
            .UseSqlServer("Server=.;Database=Library;Trusted_Connection=True;")
            .Options;
        return new LibraryDbContext(options);
    }
}`}
        />

        <h3>Project defaults: .config/dotnet-ef.json (EF Core 11)</h3>
        <p>
          In a layered solution, every command used to need{' '}
          <code>--project</code> and <code>--startup-project</code>. Commit the
          defaults once instead:
        </p>
        <Code
          html={`{
  <span class="ty">"project"</span>: <span class="str">"src/Library.Infrastructure"</span>,
  <span class="ty">"startupProject"</span>: <span class="str">"src/Library.Api"</span>
}`}
        />

        <h3>Database-first / reverse engineering</h3>
        <p>
          Every workflow so far runs in the direction &quot;C# model → migration
          → schema.&quot; Scaffolding runs it backwards: EF inspects an existing
          database&apos;s actual schema — its tables, columns, keys, and foreign
          keys — and generates the C# entity classes and <code>DbContext</code>{' '}
          that would produce that same model, useful when the database already
          exists and predates the app, or is owned and managed by a separate
          team:
        </p>
        <Bash
          code={`dotnet ef dbcontext scaffold "Name=ConnectionStrings:Library" \\
  Microsoft.EntityFrameworkCore.SqlServer -o Models`}
        />
        <Callout>
          <code>Name=ConnectionStrings:Library</code> reads the connection
          string from configuration or user secrets, so a password never ends up
          in your shell history or in the generated <code>OnConfiguring</code>.
        </Callout>
      </Topic>

      <Topic id="providers" no="27" title="Provider landscape">
        <Tags level="Beginner" />
        <p>
          Everything above is provider-agnostic EF Core — the database
          underneath is a swap.
        </p>
        <p>
          This works because EF&apos;s architecture deliberately separates the
          parts that don&apos;t change (LINQ translation logic, the change
          tracker, migrations infrastructure) from a <strong>provider</strong>{' '}
          layer that plugs in per-database and handles the actual SQL dialect,
          type mapping, and connection management. Swapping{' '}
          <code>UseSqlServer</code> for <code>UseNpgsql</code> changes which
          provider translates your LINQ into SQL — it doesn&apos;t change how
          you write entities, queries, or migrations above that layer.
          That&apos;s the whole value proposition of an ORM: the same C#
          genuinely targeting different databases, with the provider absorbing
          the dialect differences.
        </p>
        <RefTable
          headers={['Provider', 'Package', 'Notes']}
          rows={[
            [
              'SQL Server / Azure SQL',
              <code>Microsoft.EntityFrameworkCore.SqlServer</code>,
              'First-party, most complete feature support (temporal tables, JSON, full-text, vectors, stored proc mapping). EF Core 11 defaults to compatibility level 160 (SQL Server 2022).',
            ],
            [
              'PostgreSQL',
              <code>Npgsql.EntityFrameworkCore.PostgreSQL</code>,
              'Community-maintained, excellent parity — adds native array, JSONB, and pgvector support. Wait for the matching 11.x release before upgrading.',
            ],
            [
              'SQLite',
              <code>Microsoft.EntityFrameworkCore.Sqlite</code>,
              'First-party. Great for tests and small/embedded apps; limited ALTER TABLE support affects some migrations.',
            ],
            [
              'MySQL / MariaDB',
              <code>Pomelo.EntityFrameworkCore.MySql</code>,
              'Community-maintained, the de facto standard MySQL provider. Historically ships months after each EF major — check before upgrading.',
            ],
            [
              'Azure Cosmos DB',
              <code>Microsoft.EntityFrameworkCore.Cosmos</code>,
              'Document database — no migrations, no relational joins; a genuinely different mental model. Supports vector and full-text search.',
            ],
            [
              'InMemory',
              <code>Microsoft.EntityFrameworkCore.InMemory</code>,
              "Testing only — see Testing chapter's caveats.",
            ],
          ]}
        />
      </Topic>

      <Topic id="upgrade" no="28" title="Upgrading from EF Core 10 to 11">
        <Tags level="Intermediate" badges={['EF Core 11', '.NET 11']} />
        <h4>Should you upgrade?</h4>
        <RefTable
          headers={[
            'Stay on EF Core 10 (LTS) if…',
            'Move to EF Core 11 (STS) if…',
          ]}
          rows={[
            [
              'You’re staying on .NET 10; a provider you depend on (Pomelo, a commercial one) has no 11.x release yet; your platform team only certifies LTS',
              'You want FullJoin, full-text search, the migration tooling, automatic AOT artifacts, and the free SQL improvements now. Both are supported until November 2028',
            ],
          ]}
        />
        <p>
          Coming from EF Core 8 or 9? Those reached end of support on November
          10, 2026 — upgrade now, to either version. Read the breaking-change
          notes for each major you skip.
        </p>
        <h4>The mechanical part</h4>
        <Bash
          code={`# 1. retarget to .NET 11 -- EF Core 11 requires it
#      <TargetFramework>net11.0</TargetFramework>
# 2. update every EF package (and your provider) to 11.0.x
dotnet package update --project src/Library.Infrastructure
# 3. update the CLI tool
dotnet tool update --global dotnet-ef
# 4. make sure the model and migrations still agree, then run every test
dotnet ef migrations has-pending-model-changes
dotnet test`}
        />
        <h4>Breaking and behavior changes to check</h4>
        <RefTable
          headers={['Change', 'Symptom', 'Fix']}
          rows={[
            [
              <>
                <code>UseSqlServer</code> assumes SQL Server 2022
              </>,
              <>
                SQL errors about <code>LEAST</code>/<code>GREATEST</code> or
                other 2022 syntax on older servers
              </>,
              <code>sql.UseCompatibilityLevel(150)</code>,
            ],
            [
              'Microsoft.Data.SqlClient 7',
              'Entra ID (Azure AD) authentication stops working',
              <>
                Add <code>Microsoft.Data.SqlClient.Extensions.Azure</code>
              </>,
            ],
            [
              'Split queries detect concurrent changes',
              <>
                <code>DbQueryConcurrencyException</code> where you used to get
                silently empty collections
              </>,
              <>
                Retry, use a snapshot transaction, or{' '}
                <code>AsSingleQuery()</code>
              </>,
            ],
            [
              'Owned JSON collections without a key are obsolete',
              'Obsolescence warning (an error with TreatWarningsAsErrors)',
              <>
                Switch to{' '}
                <code>ComplexCollection(..., e =&gt; e.ToJson())</code>
              </>,
            ],
            [
              <>
                <code>Migrate()</code> with no migrations throws
              </>,
              'Startup fails in projects that call Migrate() but never added a migration',
              <>
                Add an initial migration, or use <code>EnsureCreated</code> for
                throwaway databases
              </>,
            ],
            [
              <>
                <code>EFOptimizeContext</code> removed
              </>,
              'The MSBuild property no longer does anything',
              <>
                Rely on <code>PublishAot</code>, or use{' '}
                <code>EFScaffoldModelStage</code>/
                <code>EFPrecompileQueriesStage</code>
              </>,
            ],
          ]}
        />
        <Callout>
          After upgrading, compare the SQL for your hottest queries (
          <code>ToQueryString()</code> or the logs) before and after. Most
          changes will be the pruned joins and dropped <code>ORDER BY</code>{' '}
          keys you wanted — but it&apos;s the fastest way to spot a plan
          regression before production does.
        </Callout>
        <p>
          Twenty-eight chapters, one library, zero placeholder{' '}
          <code>Order</code>/<code>Customer</code> tables. Every code block in
          this guide targets EF Core 11 on .NET 11.
        </p>
      </Topic>
    </>
  )
}
