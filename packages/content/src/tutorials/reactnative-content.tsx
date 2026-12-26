import { highlightBash, highlightJson, highlightTs } from './highlight'
import {
  Callout,
  Code,
  Deepdive,
  Exercise,
  ModuleTitle,
  RefTable,
  Tags,
  Topic,
} from './primitives'

const RN_TYPES = [
  'React',
  'ReactNode',
  'View',
  'Text',
  'TextInput',
  'TextInputInstance',
  'Pressable',
  'ScrollView',
  'FlatList',
  'FlashList',
  'Image',
  'Modal',
  'Switch',
  'ActivityIndicator',
  'RefreshControl',
  'KeyboardAvoidingView',
  'StyleSheet',
  'Platform',
  'Appearance',
  'AppState',
  'Alert',
  'Animated',
  'Stack',
  'Tabs',
  'NativeTabs',
  'Link',
  'Redirect',
  'SplashScreen',
  'SecureStore',
  'Storage',
  'SQLiteProvider',
  'SQLiteDatabase',
  'QueryClient',
  'QueryClientProvider',
  'CameraView',
  'ImagePicker',
  'Notifications',
  'BackgroundTask',
  'TaskManager',
  'Updates',
  'Haptics',
  'File',
  'Directory',
  'Paths',
  'Host',
  'GestureDetector',
  'GestureHandlerRootView',
  'Book',
  'Loan',
  'Member',
  'useState',
  'useEffect',
  'useRef',
  'useMemo',
  'useCallback',
  'useContext',
  'useQuery',
  'useMutation',
  'useQueryClient',
  'useRouter',
  'useLocalSearchParams',
  'useIsFocused',
  'useColorScheme',
  'useWindowDimensions',
  'useSafeAreaInsets',
  'useSQLiteContext',
  'useSharedValue',
  'useAnimatedStyle',
  'usePanGesture',
  'describe',
  'it',
  'test',
  'expect',
  'jest',
]

function Tsx({ code }: { code: string }) {
  return <Code html={highlightTs(code, RN_TYPES)} />
}

function Json({ code }: { code: string }) {
  return <Code html={highlightJson(code)} />
}

function Bash({ code }: { code: string }) {
  return <Code html={highlightBash(code)} />
}

export function ReactNativeContent() {
  return (
    <>
      <ModuleTitle>Part 1 — Foundations</ModuleTitle>

      <Topic id="what-why" no="01" title="What React Native & Expo Are">
        <Tags level="Beginner" badges={['Expo SDK 58', 'React Native 0.88']} />
        <p>
          <strong>React Native</strong> lets you write an app in React and have
          it draw <em>real native views</em>. A <code>&lt;View&gt;</code>{' '}
          becomes a <code>UIView</code> on iOS and an{' '}
          <code>android.view.ViewGroup</code> on Android. It isn’t a website in
          a wrapper: there is no DOM, no CSS file and no browser.
        </p>
        <p>
          <strong>Expo</strong> is the framework around it, in the way that
          TanStack Start or Next.js is a framework around React. It adds
          file-based navigation, a library of device APIs that share one style,
          and tools to build, sign, submit and update the app. The React Native
          docs themselves recommend starting with a framework like Expo.
        </p>
        <RefTable
          headers={['Layer', 'What it gives you']}
          rows={[
            [
              'React',
              'Components, props, state, hooks — exactly as on the web',
            ],
            [
              'React Native',
              <>
                Native building blocks (<code>View</code>, <code>Text</code>,{' '}
                <code>FlatList</code>), layout, styling, touch
              </>,
            ],
            [
              'Expo SDK',
              'Camera, notifications, SQLite, secure storage, images, fonts…',
            ],
            ['Expo Router', 'Screens and navigation from files in src/app'],
            ['EAS', 'Cloud builds, store submission and over-the-air updates'],
          ]}
        />
        <h4>How your code reaches the screen</h4>
        <p>
          <strong>Metro</strong> bundles your JavaScript.{' '}
          <strong>Hermes</strong>, a small engine built for phones, runs it on
          the <em>JS thread</em>. The renderer, called <strong>Fabric</strong>,
          turns your React tree into native views, which are drawn on the{' '}
          <em>UI thread</em>. Keep those two threads in mind: nearly every
          performance topic later comes down to not making one wait for the
          other.
        </p>
        <Callout>
          <strong>If you’ve read older articles:</strong> they talk about a slow
          “bridge” that passed JSON between JavaScript and native code. That was
          the old architecture. Since React Native 0.82, apps run entirely on
          the New Architecture, where JavaScript calls native code directly.
        </Callout>
        <h4>The running example — Maple Street Library</h4>
        <p>
          We’ll build a pocket version of the library used across all the
          tutorials on this site: browse books, borrow them for 14 days (28 for
          premium members), and get a reminder before they’re due. Everything
          starts from one type:
        </p>
        <Tsx
          code={`// src/lib/types.ts
export type Book = {
  id: number;
  title: string;
  author: string;
  publishedYear: number;
  copiesTotal: number;
  copiesAvailable: number;
  coverUrl?: string;
};

export const sampleBooks: Book[] = [
  { id: 1, title: "Pride and Prejudice", author: "Jane Austen", publishedYear: 1813, copiesTotal: 3, copiesAvailable: 2 },
  { id: 2, title: "Frankenstein", author: "Mary Shelley", publishedYear: 1818, copiesTotal: 2, copiesAvailable: 2 },
  { id: 3, title: "Moby-Dick", author: "Herman Melville", publishedYear: 1851, copiesTotal: 1, copiesAvailable: 1 },
  { id: 5, title: "The Time Machine", author: "H. G. Wells", publishedYear: 1895, copiesTotal: 1, copiesAvailable: 0 },
];`}
        />
        <Callout>
          <strong>Before you start:</strong> you should be comfortable with
          components, props, state and effects. If not, do Parts 1 and 2 of the
          React &amp; TanStack Start tutorial first — all of it carries over.
        </Callout>
      </Topic>

      <Topic id="setup" no="02" title="Setup & Project Structure">
        <Tags level="Beginner" badges={['Expo SDK 58']} />
        <p>
          You need Node 22.13 or newer and a phone or an emulator. You do{' '}
          <em>not</em> need a Mac to begin: Windows and Linux can run Android
          locally and build iOS in the cloud.
        </p>
        <Bash
          code={`npx create-expo-app@latest maple-library --template default@sdk-58
cd maple-library
npx expo start

# then, in the terminal:
#   a   open on an Android emulator
#   i   open on the iOS simulator (Mac only)
#   j   open React Native DevTools
#   r   reload the app`}
        />
        <h4>Expo Go or a development build?</h4>
        <p>
          <strong>Expo Go</strong> is a ready-made app from the store that runs
          your JavaScript when you scan a QR code. It’s the quickest way to
          start, but it contains a fixed set of native code. A{' '}
          <strong>development build</strong> is your own app plus developer
          tools, and can include any native library.
        </p>
        <RefTable
          headers={['', 'Expo Go', 'Development build']}
          rows={[
            ['Setup', 'Scan a QR code', 'Compile once, then reuse'],
            ['Native libraries', 'Only the ones bundled in it', 'Any'],
            ['Your icon, name, permissions text', 'No', 'Yes'],
            ['Remote push on Android', 'No', 'Yes'],
            [
              'Good for',
              'Learning, quick experiments',
              'Any app you will ship',
            ],
          ]}
        />
        <Callout variant="warn">
          Expo Go supports one SDK version at a time, and store releases can
          arrive weeks after a new SDK. If it says your project is incompatible,
          nothing is wrong with your code — use a development build (Topic 40).
        </Callout>
        <h4>What’s in the project</h4>
        <Bash
          code={`app.json             # app name, icon, permissions, plugins
package.json
tsconfig.json        # sets up the @/ import alias
assets/              # images and fonts bundled into the app
src/
  app/               # every file here is a screen or a layout
    _layout.tsx
    index.tsx
  components/        # ordinary components
  lib/               # types, API client, helpers`}
        />
        <p>
          There are no <code>android</code> or <code>ios</code> folders, and
          that’s deliberate. Expo generates them from <code>app.json</code> when
          they’re needed, so you don’t maintain them by hand.
        </p>
        <Callout>
          <strong>Always add packages with</strong>{' '}
          <code>npx expo install &lt;package&gt;</code>, not plain{' '}
          <code>npm install</code>. It picks the version tested with your SDK. A
          mismatched native library is the most common cause of a crash at
          startup.
        </Callout>
      </Topic>

      <Topic id="core-components" no="03" title="Core Components">
        <Tags level="Beginner" />
        <p>
          There’s no HTML here, so <code>&lt;div&gt;</code> and{' '}
          <code>&lt;p&gt;</code> don’t exist. You import components from{' '}
          <code>react-native</code> instead:
        </p>
        <RefTable
          headers={['On the web', 'In React Native', 'Remember']}
          rows={[
            [
              <code>div</code>,
              <code>View</code>,
              'A box. Uses flexbox by default and never scrolls',
            ],
            [
              <>
                <code>p</code>, <code>span</code>, <code>h1</code>
              </>,
              <code>Text</code>,
              <>
                <strong>All</strong> text must be inside one
              </>,
            ],
            [
              <code>button</code>,
              <code>Pressable</code>,
              'Handles touch; looks like nothing until you style it',
            ],
            [<code>input</code>, <code>TextInput</code>, 'One value per input'],
            [
              <code>img</code>,
              <>
                <code>Image</code> from <code>expo-image</code>
              </>,
              'Needs a size',
            ],
            [
              <code>overflow: auto</code>,
              <code>ScrollView</code>,
              'Renders every child at once',
            ],
            [
              <>
                <code>ul</code> with many items
              </>,
              <code>FlatList</code>,
              'Renders only what is near the screen',
            ],
          ]}
        />
        <Tsx
          code={`// src/components/BookCard.tsx
import { Text, View } from "react-native";
import type { Book } from "@/lib/types";

export function BookCard({ book }: { book: Book }) {
  const available = book.copiesAvailable > 0;

  return (
    <View>
      <Text>{book.title}</Text>
      <Text>
        {book.author} · {book.publishedYear}
      </Text>
      <Text>{available ? "Available" : "On loan"}</Text>
    </View>
  );
}`}
        />
        <Tsx
          code={`// src/app/index.tsx
import { ScrollView } from "react-native";
import { BookCard } from "@/components/BookCard";
import { sampleBooks } from "@/lib/types";

export default function CatalogScreen() {
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic">
      {sampleBooks.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </ScrollView>
  );
}`}
        />
        <Callout variant="warn">
          <strong>The first error everyone meets:</strong> “Text strings must be
          rendered within a &lt;Text&gt; component”. It usually comes from{' '}
          <code>{'{holds && <HoldsBadge />}'}</code> when <code>holds</code> is{' '}
          <code>0</code>. On the web that prints a stray 0; here it crashes.
          Write <code>{'{holds > 0 && <HoldsBadge />}'}</code>.
        </Callout>
        <Exercise
          id="ans-core-components"
          prompt={
            <>
              Show how many copies are left, such as “2 of 3 copies”, but only
              when the library owns more than one copy.
            </>
          }
        >
          <Tsx
            code={`{book.copiesTotal > 1 && (
  <Text>
    {book.copiesAvailable} of {book.copiesTotal} copies
  </Text>
)}`}
          />
        </Exercise>
      </Topic>

      <Topic id="styling" no="04" title="Styling with StyleSheet">
        <Tags level="Beginner" />
        <p>
          Styles are JavaScript objects passed to the <code>style</code> prop.
          The names match CSS but are camelCased, and there are no selectors:
          each component gets exactly the styles you hand it.
        </p>
        <Tsx
          code={`// src/components/BookCard.tsx
import { StyleSheet, Text, View } from "react-native";
import type { Book } from "@/lib/types";

export function BookCard({ book }: { book: Book }) {
  const available = book.copiesAvailable > 0;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{book.title}</Text>
      <Text style={styles.meta}>
        {book.author} · {book.publishedYear}
      </Text>
      {/* an array merges left to right; false is ignored */}
      <Text style={[styles.status, !available && styles.onLoan]}>
        {available ? "Available" : "On loan"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    gap: 4,
    borderRadius: 12,
    backgroundColor: "white",
    boxShadow: "0 1px 4px rgba(0, 0, 0, 0.15)",
  },
  title: { fontSize: 17, fontWeight: "600" },
  meta: { color: "#666" },
  status: { color: "#047857" },
  onLoan: { color: "#b45309" },
});`}
        />
        <h4>What’s different from CSS</h4>
        <ul>
          <li>
            <strong>Numbers have no unit.</strong> <code>16</code> means 16
            density-independent pixels, which look about the same size on every
            screen. Percentages are strings: <code>&quot;50%&quot;</code>.
          </li>
          <li>
            <strong>Almost nothing is inherited.</strong> A <code>color</code>{' '}
            on a <code>View</code> doesn’t reach the text inside. Only a{' '}
            <code>Text</code> nested in another <code>Text</code> inherits its
            style.
          </li>
          <li>
            <strong>No media queries or :hover.</strong> You use hooks and props
            instead (Topics 11 and 13).
          </li>
        </ul>
        <p>
          Because nothing is inherited, make your own text component early. It’s
          the one place that knows your font and sizes:
        </p>
        <Tsx
          code={`// src/components/Txt.tsx
import { StyleSheet, Text, type TextProps } from "react-native";

type Props = TextProps & { variant?: "title" | "body" | "small" };

export function Txt({ variant = "body", style, ...props }: Props) {
  return <Text style={[styles[variant], style]} {...props} />;
}

const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: "700" },
  body: { fontSize: 16, lineHeight: 23 },
  small: { fontSize: 13, lineHeight: 18 },
});`}
        />
        <Deepdive>
          <strong>Why StyleSheet.create?</strong> It returns your object almost
          unchanged. What you gain is type checking — a typo like{' '}
          <code>fontWieght</code> is an error — and objects created once instead
          of on every render. Libraries such as NativeWind add Tailwind classes
          on top, but they produce these same style objects, so learn this
          first.
        </Deepdive>
      </Topic>

      <Topic id="flexbox-layout" no="05" title="Flexbox Layout">
        <Tags level="Beginner" />
        <p>
          Layout is flexbox almost everywhere. If you know it from the web, you
          only need to learn three changed defaults:
        </p>
        <RefTable
          headers={['Property', 'Web default', 'React Native default']}
          rows={[
            [
              <code>display</code>,
              <code>block</code>,
              <>
                <code>flex</code> on every View
              </>,
            ],
            [
              <code>flexDirection</code>,
              <code>row</code>,
              <>
                <code>column</code> — phones are tall
              </>,
            ],
            [<code>flexShrink</code>, <code>1</code>, <code>0</code>],
          ]}
        />
        <p>
          <code>justifyContent</code> places children along the main direction,{' '}
          <code>alignItems</code> across it, and <code>flex: 1</code> means
          “take the space that’s left”. Here’s a book row with a cover on the
          left, text in the middle and a badge on the right:
        </p>
        <Tsx
          code={`// src/components/BookRow.tsx
import { StyleSheet, Text, View } from "react-native";
import type { Book } from "@/lib/types";

export function BookRow({ book }: { book: Book }) {
  return (
    <View style={styles.row}>
      <View style={styles.cover} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {book.title}
        </Text>
        <Text>{book.author}</Text>
      </View>
      <Text>{book.copiesAvailable > 0 ? "In" : "Out"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12 },
  cover: { width: 44, aspectRatio: 2 / 3, borderRadius: 4, backgroundColor: "#ddd" },
  info: { flex: 1 }, // takes the leftover width, so long titles are cut with "…"
  title: { fontWeight: "600" },
});`}
        />
        <Callout variant="warn">
          <strong>Screen is blank?</strong> It’s usually a missing{' '}
          <code>flex: 1</code>. A View is only as tall as its content, so a list
          inside a parent with no height has nowhere to draw. Follow the chain
          of parents up to the screen and give each one <code>flex: 1</code>.
        </Callout>
        <Callout variant="warn">
          <strong>Text running off the screen?</strong> Because{' '}
          <code>flexShrink</code> is 0, text in a row won’t wrap by itself. Give
          its container <code>flex: 1</code>, as <code>info</code> has above.
        </Callout>
        <Exercise
          id="ans-flexbox"
          prompt={
            <>
              Make a screen with a header at the top, a “Borrow” bar fixed at
              the bottom, and content that fills everything between them.
            </>
          }
        >
          <Tsx
            code={`<View style={{ flex: 1 }}>
  <Header />
  <ScrollView style={{ flex: 1 }}>{/* content */}</ScrollView>
  <BorrowBar />
</View>`}
          />
          <p>
            Only the middle child has <code>flex: 1</code>, so it takes what the
            other two leave. No absolute positioning needed.
          </p>
        </Exercise>
      </Topic>

      <Topic id="touch-input" no="06" title="Touch & Text Input">
        <Tags level="Beginner" />
        <p>
          <code>Pressable</code> makes anything tappable. A finger has no hover,
          so the pressed state is the only feedback people get. Its{' '}
          <code>style</code> prop can be a function that receives it:
        </p>
        <Tsx
          code={`// src/components/Button.tsx
import { Pressable, StyleSheet, Text } from "react-native";

type Props = { label: string; onPress: () => void; disabled?: boolean };

export function Button({ label, onPress, disabled }: Props) {
  return (
    <Pressable
      role="button"
      disabled={disabled}
      onPress={onPress}
      hitSlop={8}
      android_ripple={{ color: "#ffffff40" }}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#171717",
  },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.4 },
  label: { color: "white", fontWeight: "600" },
});`}
        />
        <p>
          <code>hitSlop</code> grows the touch area without changing the look.
          Aim for at least 44 × 44 points on iOS and 48 × 48 on Android.
        </p>
        <h4>Text input</h4>
        <p>
          <code>TextInput</code> gives you the text directly through{' '}
          <code>onChangeText</code>, with no event object to unwrap:
        </p>
        <Tsx
          code={`// src/components/SearchBox.tsx
import { StyleSheet, TextInput } from "react-native";

type Props = { value: string; onChange: (text: string) => void };

export function SearchBox({ value, onChange }: Props) {
  return (
    <TextInput
      value={value}
      onChangeText={onChange}
      placeholder="Search title or author"
      aria-label="Search the catalog"
      autoCapitalize="none"
      autoCorrect={false}
      returnKeyType="search"
      clearButtonMode="while-editing" // iOS only
      style={styles.input}
    />
  );
}

const styles = StyleSheet.create({
  input: { height: 44, paddingHorizontal: 12, borderRadius: 10, backgroundColor: "#f1f1f1", fontSize: 16 },
});`}
        />
        <Callout>
          You’ll see <code>TouchableOpacity</code> in older code. It still
          works, but <code>Pressable</code> covers the same cases with more
          control, so use it for anything new.
        </Callout>
      </Topic>

      <Topic id="lists" no="07" title="Lists with FlatList">
        <Tags level="Beginner" />
        <p>
          <code>ScrollView</code> renders all its children immediately. That’s
          fine for a settings page, but not for 5,000 books.{' '}
          <code>FlatList</code> only renders rows near the visible area, and
          comes with pull-to-refresh, infinite scroll and empty states.
        </p>
        <Tsx
          code={`// src/app/index.tsx
import { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { BookRow } from "@/components/BookRow";
import { SearchBox } from "@/components/SearchBox";
import { sampleBooks } from "@/lib/types";

export default function CatalogScreen() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const books = sampleBooks.filter((b) => \`\${b.title} \${b.author}\`.toLowerCase().includes(q));

  return (
    <View style={styles.screen}>
      <SearchBox value={query} onChange={setQuery} />
      <FlatList
        data={books}
        keyExtractor={(book) => String(book.id)}
        renderItem={({ item }) => <BookRow book={item} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<Text style={styles.empty}>No books match “{query}”.</Text>}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12 },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: "#ccc" },
  empty: { padding: 32, textAlign: "center" },
});`}
        />
        <RefTable
          caption="Props you'll reach for next"
          headers={['Prop', 'Use']}
          rows={[
            [
              <>
                <code>refreshing</code> + <code>onRefresh</code>
              </>,
              'Pull to refresh',
            ],
            [
              <>
                <code>onEndReached</code> + <code>onEndReachedThreshold</code>
              </>,
              'Load the next page when nearing the end',
            ],
            [
              <>
                <code>ListHeaderComponent</code> /{' '}
                <code>ListFooterComponent</code>
              </>,
              'Content that scrolls with the list',
            ],
            [
              <code>extraData</code>,
              'Re-render rows when something outside data changes, such as the selected id',
            ],
            [
              <code>numColumns</code>,
              <>
                Grid layout. Changing it needs a new <code>key</code> on the
                list
              </>,
            ],
          ]}
        />
        <p>
          For grouped data, such as books by genre, use <code>SectionList</code>
          . It works the same way with a <code>sections</code> prop.
        </p>
        <Callout variant="warn">
          <strong>Don’t put a FlatList inside a ScrollView</strong> that scrolls
          the same way. The list can no longer tell what is visible, so it
          renders every row, and React Native logs a warning. Put the extra
          content in <code>ListHeaderComponent</code> instead.
        </Callout>
        <Exercise
          id="ans-lists"
          prompt={
            <>
              Above the list, show “N books” and make it scroll away with the
              rows.
            </>
          }
        >
          <Tsx
            code={`<FlatList
  ListHeaderComponent={<Text>{books.length} books</Text>}
  // ...the same props as before
/>`}
          />
        </Exercise>
      </Topic>

      <Topic id="images-fonts" no="08" title="Images, Fonts & Icons">
        <Tags level="Beginner" />
        <p>
          Use <code>Image</code> from <code>expo-image</code> rather than the
          one in React Native. It caches to disk, fades in, and shows a
          placeholder while loading.
        </p>
        <Bash code={`npx expo install expo-image expo-font expo-symbols`} />
        <Tsx
          code={`// src/components/Cover.tsx
import { Image } from "expo-image";
import { StyleSheet } from "react-native";
import type { Book } from "@/lib/types";

export function Cover({ book, width = 44 }: { book: Book; width?: number }) {
  return (
    <Image
      source={book.coverUrl}
      placeholder={{ blurhash: "LEHV6nWB2yk8pyo0adR*.7kCMdnj" }}
      contentFit="cover"
      transition={150}
      recyclingKey={String(book.id)} // clears the old cover when a list reuses the row
      alt={\`Cover of \${book.title}\`}
      style={[styles.cover, { width }]}
    />
  );
}

const styles = StyleSheet.create({
  cover: { aspectRatio: 2 / 3, borderRadius: 4, backgroundColor: "#ddd" },
});`}
        />
        <Callout variant="warn">
          <strong>Remote images need a size.</strong> The app can’t know an
          image’s dimensions before downloading it, so without a width and
          height (or an <code>aspectRatio</code>) it takes up no space and you
          see nothing. Files loaded with <code>require()</code> are measured
          when the app is bundled.
        </Callout>
        <h4>Custom fonts</h4>
        <p>
          The simplest way is the config plugin, which puts the font inside the
          app so it’s ready from the first frame:
        </p>
        <Json
          code={`// app.json
{
  "expo": {
    "plugins": [
      ["expo-font", { "fonts": ["./assets/fonts/Lora-Bold.ttf"] }]
    ]
  }
}`}
        />
        <p>
          Then use <code>fontFamily: &quot;Lora-Bold&quot;</code>. Android uses
          the file name, while iOS uses the name stored inside the font file.
          Give the file that same name and one value works on both. This is a
          native change: it needs a new development build and doesn’t work in
          Expo Go.
        </p>
        <h4>Icons</h4>
        <p>
          <code>expo-symbols</code> draws the platform’s own icons: SF Symbols
          on iOS and Material Symbols on Android.
        </p>
        <Tsx
          code={`// src/components/BookIcon.tsx
import { SymbolView } from "expo-symbols";

export function BookIcon({ color }: { color: string }) {
  return <SymbolView name={{ ios: "book", android: "menu_book" }} size={22} tintColor={color} />;
}`}
        />
      </Topic>

      <ModuleTitle>Part 2 — Platform-Aware UI</ModuleTitle>

      <Topic id="safe-areas" no="09" title="Safe Areas & Edge-to-Edge">
        <Tags level="Beginner" />
        <p>
          Phones have notches, rounded corners, a status bar and a home
          indicator. On both platforms your app draws <em>behind</em> all of
          them — Android calls this edge-to-edge. The <strong>safe area</strong>{' '}
          is the part nothing covers, and keeping content inside it is your job.
        </p>
        <p>
          Expo Router already sets up the provider, and native headers and tab
          bars handle their own edges. You only need insets on screens without
          them, or for something fixed to an edge:
        </p>
        <Tsx
          code={`// src/components/BorrowBar.tsx
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "@/components/Button";

export function BorrowBar({ onBorrow }: { onBorrow: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    // the background reaches the screen edge; the button stays above the home indicator
    <View style={[styles.bar, { paddingBottom: insets.bottom + 12 }]}>
      <Button label="Borrow for 14 days" onPress={onBorrow} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { paddingTop: 12, paddingHorizontal: 16, backgroundColor: "white" },
});`}
        />
        <h4>For scrolling screens, inset the content</h4>
        <p>
          Padding on the outside of a list cuts the content off in a hard line.
          Padding on the <em>content</em> lets it slide under the bars while the
          last row can still be scrolled fully into view:
        </p>
        <Tsx
          code={`<FlatList
  contentInsetAdjustmentBehavior="automatic"               // iOS: adjusts for header and tab bar
  contentContainerStyle={{ paddingBottom: insets.bottom }} // Android, or a screen with no tab bar
/>`}
        />
        <Callout variant="warn">
          The <code>SafeAreaView</code> exported by <code>react-native</code> is
          deprecated. Use <code>react-native-safe-area-context</code>, which
          works on both platforms.
        </Callout>
      </Topic>

      <Topic id="keyboard-forms" no="10" title="Forms & the Keyboard">
        <Tags level="Intermediate" />
        <p>
          The on-screen keyboard covers about half the screen, and the field
          being typed in is often under it. A good form does three things: it
          keeps the field visible, moves to the next field, and lets the phone
          fill in what it already knows.
        </p>
        <Tsx
          code={`// src/components/SignInForm.tsx
import { useRef, useState } from "react";
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput, type TextInputInstance } from "react-native";
import { Button } from "@/components/Button";

type Props = { onSubmit: (email: string, password: string) => Promise<void> };

export function SignInForm({ onSubmit }: Props) {
  const passwordRef = useRef<TextInputInstance>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  async function submit() {
    if (!email.includes("@")) return setError("Enter a valid email address.");
    setError(undefined);
    setBusy(true);
    try {
      await onSubmit(email, password);
    } catch {
      setError("That email and password don't match.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.fill}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.form}>
        <TextInput
          value={email}
          onChangeText={setEmail}
          aria-label="Email"
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          returnKeyType="next"
          submitBehavior="submit" // keep the keyboard open while focus moves
          onSubmitEditing={() => passwordRef.current?.focus()}
          style={styles.input}
        />
        <TextInput
          ref={passwordRef}
          value={password}
          onChangeText={setPassword}
          aria-label="Password"
          placeholder="Password"
          secureTextEntry
          autoComplete="current-password"
          returnKeyType="done"
          onSubmitEditing={submit}
          style={styles.input}
        />
        {error && <Text role="alert">{error}</Text>}
        <Button label={busy ? "Signing in…" : "Sign in"} disabled={busy} onPress={submit} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  form: { padding: 16, gap: 12 },
  input: { height: 48, paddingHorizontal: 12, borderWidth: 1, borderColor: "#ccc", borderRadius: 10, fontSize: 16 },
});`}
        />
        <RefTable
          headers={['Prop', 'Why it matters']}
          rows={[
            [
              <code>keyboardType</code>,
              'Shows @ for emails, digits for card numbers',
            ],
            [
              <code>autoComplete</code>,
              'Lets the password manager and one-time codes fill the field',
            ],
            [
              <code>keyboardShouldPersistTaps</code>,
              <>
                Without <code>&quot;handled&quot;</code>, the first tap on “Sign
                in” only closes the keyboard
              </>,
            ],
            [
              <code>keyboardVerticalOffset</code>,
              <>
                Set it on <code>KeyboardAvoidingView</code> to the header’s
                height if the field still ends up slightly covered
              </>,
            ],
          ]}
        />
        <Callout>
          For long forms or chat screens, look at{' '}
          <code>react-native-keyboard-controller</code>. It follows the keyboard
          frame by frame and has a scroll view that always reveals the focused
          field. For many fields with validation, React Hook Form and Zod work
          the same as on the web.
        </Callout>
      </Topic>

      <Topic id="dark-mode" no="11" title="Dark Mode & Theming">
        <Tags level="Beginner" />
        <p>
          <code>useColorScheme()</code> returns the current scheme and
          re-renders when it changes. Give your colours names that describe
          their <em>job</em>, then pick a set:
        </p>
        <Tsx
          code={`// src/lib/theme.ts
import { useColorScheme } from "react-native";

const light = { background: "#ffffff", card: "#f5f5f5", text: "#0a0a0a", muted: "#666666", accent: "#047857" };
const dark: typeof light = { background: "#0a0a0a", card: "#1c1c1c", text: "#fafafa", muted: "#a1a1a1", accent: "#34d399" };

export function useTheme() {
  const scheme = useColorScheme() === "dark" ? "dark" : "light";
  return { scheme, colors: scheme === "dark" ? dark : light } as const;
}`}
        />
        <p>
          Static styles stay in <code>StyleSheet.create</code>, and the colour
          is added where it’s used:
        </p>
        <Tsx
          code={`const { colors } = useTheme();

<View style={[styles.card, { backgroundColor: colors.card }]}>
  <Text style={[styles.title, { color: colors.text }]}>{book.title}</Text>
</View>`}
        />
        <p>
          Headers and the background between screens belong to the navigator, so
          tell it about your theme too:
        </p>
        <Tsx
          code={`// src/app/_layout.tsx
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useTheme } from "@/lib/theme";

export default function RootLayout() {
  const { scheme } = useTheme();
  return (
    <ThemeProvider value={scheme === "dark" ? DarkTheme : DefaultTheme}>
      <StatusBar style="auto" />
      <Stack />
    </ThemeProvider>
  );
}`}
        />
        <Callout variant="warn">
          <strong>Dark mode does nothing?</strong> Check that{' '}
          <code>app.json</code> has{' '}
          <code>&quot;userInterfaceStyle&quot;: &quot;automatic&quot;</code>.
          Without it the app is locked to light.
        </Callout>
        <Exercise
          id="ans-dark-mode"
          prompt={
            <>
              Add a setting where members choose Light, Dark or System,
              overriding the phone’s setting.
            </>
          }
        >
          <Tsx
            code={`// src/lib/theme-setting.ts
import { Appearance } from "react-native";

export function applyTheme(setting: "light" | "dark" | "system") {
  // every useColorScheme() in the app updates by itself
  Appearance.setColorScheme(setting === "system" ? "unspecified" : setting);
}`}
          />
          <p>Topic 23 shows how to remember the choice between launches.</p>
        </Exercise>
      </Topic>

      <Topic id="platform-code" no="12" title="Platform-Specific Code">
        <Tags level="Intermediate" />
        <p>
          Most code is shared. When iOS and Android should differ, use the
          smallest tool that does the job:
        </p>
        <Tsx
          code={`// src/lib/platform.ts
import { Platform, StyleSheet } from "react-native";

// 1. a single value
export const backLabel = Platform.OS === "ios" ? "Library" : undefined;

// 2. a group of styles
export const styles = StyleSheet.create({
  heading: {
    fontSize: 22,
    ...Platform.select({
      ios: { fontFamily: "Georgia" },
      android: { fontFamily: "serif" },
      default: {},
    }),
  },
});

// 3. an OS version check
export const hasLiquidGlass = Platform.OS === "ios" && parseInt(String(Platform.Version), 10) >= 26;`}
        />
        <h4>Whole files</h4>
        <p>
          When the two versions share little, split them. Metro picks the file
          for the platform it’s bundling, and the other one never ships:
        </p>
        <Bash
          code={`src/components/
  DueDatePicker.ios.tsx       # iOS
  DueDatePicker.android.tsx   # Android
  DueDatePicker.tsx           # web, and what TypeScript reads

import { DueDatePicker } from "@/components/DueDatePicker"   # no extension`}
        />
        <Callout variant="warn">
          Inside <code>src/app</code>, a platform file such as{' '}
          <code>about.ios.tsx</code> also needs a plain <code>about.tsx</code>,
          so the route exists on every platform.
        </Callout>
        <Callout>
          Before you branch, ask whether the difference is something users
          expect (a back swipe, a share icon) or just a design preference.
          Native headers, tabs and sheets already look right on each platform
          without any <code>Platform.OS</code>.
        </Callout>
      </Topic>

      <Topic id="responsive" no="13" title="Phones, Tablets & Rotation">
        <Tags level="Intermediate" />
        <p>
          Screen size isn’t fixed: phones rotate, foldables open and tablets
          split the screen between two apps. <code>useWindowDimensions</code>{' '}
          gives the current <em>window</em> size and re-renders when it changes.
        </p>
        <Tsx
          code={`// src/components/BookGrid.tsx
import { FlatList, StyleSheet, useWindowDimensions, View } from "react-native";
import { BookCard } from "@/components/BookCard";
import type { Book } from "@/lib/types";

export function BookGrid({ books }: { books: Book[] }) {
  const { width } = useWindowDimensions();
  const columns = Math.max(1, Math.floor(width / 320));

  return (
    <FlatList
      key={columns} // FlatList can't change numColumns without a remount
      data={books}
      numColumns={columns}
      keyExtractor={(book) => String(book.id)}
      renderItem={({ item }) => (
        <View style={styles.cell}>
          <BookCard book={item} />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({ cell: { flex: 1, padding: 8 } });`}
        />
        <ul>
          <li>
            <strong>Avoid</strong>{' '}
            <code>Dimensions.get(&quot;window&quot;)</code> at the top of a
            file. It reads the size once and is wrong after a rotation.
          </li>
          <li>
            <strong>Decide by width, not device.</strong> A tablet in split view
            can be narrower than a phone in landscape.
          </li>
          <li>
            <strong>Cap long text</strong> with something like{' '}
            <code>maxWidth: 640</code> so it stays readable on a tablet.
          </li>
          <li>
            Android 16 ignores orientation locks on large screens for apps that
            target it, so test landscape even if you set{' '}
            <code>&quot;orientation&quot;: &quot;portrait&quot;</code>.
          </li>
        </ul>
      </Topic>

      <Topic id="accessibility" no="14" title="Accessibility">
        <Tags level="Intermediate" />
        <p>
          VoiceOver (iOS) and TalkBack (Android) read the screen aloud and let
          people move through it by swiping. They need to know what each element{' '}
          <em>is</em>, what it’s called, and what state it’s in. React Native
          accepts the web’s <code>role</code> and <code>aria-*</code> names:
        </p>
        <Tsx
          code={`// src/components/WishlistToggle.tsx
import { Pressable, Text } from "react-native";

type Props = { title: string; on: boolean; onChange: (next: boolean) => void };

export function WishlistToggle({ title, on, onChange }: Props) {
  return (
    <Pressable
      role="switch"
      aria-checked={on}
      aria-label={\`\${title} on wishlist\`} // otherwise it is read as "black star"
      hitSlop={12}
      onPress={() => onChange(!on)}
    >
      <Text>{on ? "★" : "☆"}</Text>
    </Pressable>
  );
}`}
        />
        <h4>Group what belongs together</h4>
        <p>
          A book row has three pieces of text. Without grouping, that’s three
          swipes per book. Making the row a single element turns it into one
          sentence:
        </p>
        <Tsx
          code={`<Pressable
  role="link"
  aria-label={\`\${book.title} by \${book.author}, \${available ? "available" : "on loan"}\`}
>
  {/* cover, title, author, badge */}
</Pressable>`}
        />
        <h4>A five-minute check</h4>
        <ul>
          <li>
            Turn on VoiceOver or TalkBack and borrow a book with your eyes
            closed.
          </li>
          <li>
            Set the system font to its largest size. Text should wrap, not be
            cut off, so use <code>minHeight</code> rather than{' '}
            <code>height</code> around text. Don’t turn off{' '}
            <code>allowFontScaling</code>.
          </li>
          <li>
            Don’t rely on colour alone: “On loan” needs the words as well as the
            orange.
          </li>
          <li>Turn on Reduce Motion and check animations (Topic 33).</li>
        </ul>
        <Callout>
          This pays off twice. The tests in Part 7 find elements by role and
          label, so an accessible screen is also an easy one to test.
        </Callout>
      </Topic>

      <ModuleTitle>Part 3 — Navigation with Expo Router</ModuleTitle>

      <Topic id="file-routing" no="15" title="File-Based Routing">
        <Tags level="Beginner" badges={['Expo Router']} />
        <p>
          In Expo Router every file in <code>src/app</code> is a screen, and its
          path is its URL. If you’ve used TanStack Start or Next.js this will
          feel familiar. The new part is <strong>layouts</strong>: a{' '}
          <code>_layout.tsx</code> decides <em>how</em> the screens beside it
          are presented — stacked, in tabs, or as a sheet.
        </p>
        <Bash
          code={`src/app/
  _layout.tsx            # the root: a Stack around everything
  (tabs)/                # a group — adds no part to the URL
    _layout.tsx          # tab bar
    index.tsx            # /
    loans.tsx            # /loans
    account.tsx          # /account
  books/
    [id].tsx             # /books/3
  sign-in.tsx            # /sign-in
  +not-found.tsx         # anything else`}
        />
        <RefTable
          headers={['File name', 'Meaning']}
          rows={[
            [<code>index.tsx</code>, 'The default screen of its folder'],
            [<code>[id].tsx</code>, 'One dynamic part of the path'],
            [<code>[...rest].tsx</code>, 'Any number of remaining parts'],
            [
              <code>(name)/</code>,
              'Groups screens under one layout; not in the URL',
            ],
            [
              <code>_layout.tsx</code>,
              'Wraps the screens next to it; not a screen itself',
            ],
            [<code>+not-found.tsx</code>, 'Shown for unknown paths'],
          ]}
        />
        <Tsx
          code={`// src/app/_layout.tsx
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="sign-in" options={{ title: "Sign in" }} />
      {/* books/[id] needs no entry: every file is added automatically */}
    </Stack>
  );
}`}
        />
        <Callout>
          <strong>Layouts are the place for providers.</strong> The root layout
          stays mounted for the whole life of the app, so the query client,
          session and theme go there.
        </Callout>
        <Callout variant="warn">
          <strong>Every file in src/app becomes a route,</strong> so keep
          components, hooks and tests outside it. And since SDK 56, import
          navigation helpers from <code>expo-router</code>: it no longer uses
          the <code>@react-navigation/*</code> packages that older guides
          import.
        </Callout>
      </Topic>

      <Topic id="stack-params" no="16" title="Stacks, Links & Params">
        <Tags level="Beginner" />
        <p>
          A <strong>stack</strong> is a pile of screens. Opening a book pushes
          one on top; Back takes it off. The screens below stay mounted, which
          is why your scroll position is still there when you return.
        </p>
        <Tsx
          code={`// src/components/BookLink.tsx
import { Link } from "expo-router";
import { Pressable } from "react-native";
import { BookRow } from "@/components/BookRow";
import type { Book } from "@/lib/types";

export function BookLink({ book }: { book: Book }) {
  return (
    <Link href={{ pathname: "/books/[id]", params: { id: book.id } }} asChild>
      <Pressable>
        <BookRow book={book} />
      </Pressable>
    </Link>
  );
}`}
        />
        <p>The screen reads its params and sets its own title:</p>
        <Tsx
          code={`// src/app/books/[id].tsx
import { Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, Text } from "react-native";
import { BookCard } from "@/components/BookCard";
import { sampleBooks } from "@/lib/types";

export default function BookScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const book = sampleBooks.find((b) => b.id === Number(id)); // params are always strings

  if (!book) return <Text>We don't have that book.</Text>;

  return (
    <>
      <Stack.Screen options={{ title: book.title }} />
      <ScrollView contentInsetAdjustmentBehavior="automatic">
        <BookCard book={book} />
      </ScrollView>
    </>
  );
}`}
        />
        <RefTable
          caption="Navigating from code: import { router } from 'expo-router'"
          headers={['Call', 'What it does']}
          rows={[
            [
              <code>router.push(href)</code>,
              'Puts a new screen on top, even if it is already open',
            ],
            [
              <code>router.navigate(href)</code>,
              'Goes there without adding a duplicate of the current screen',
            ],
            [
              <code>router.replace(href)</code>,
              'Swaps the current screen, so Back skips it',
            ],
            [<code>router.back()</code>, 'Goes back one screen'],
            [
              <code>router.dismissAll()</code>,
              'Returns to the first screen of the stack',
            ],
          ]}
        />
        <Callout>
          <strong>Pass ids, not objects.</strong> Params become part of a URL.
          If you pass the whole book, a deep link to that screen can’t work and
          the data goes stale. Pass the id and let the screen load the rest.
        </Callout>
        <Deepdive>
          <strong>Typed routes.</strong> With{' '}
          <code>&quot;experiments&quot;: {'{ "typedRoutes": true }'}</code> in{' '}
          <code>app.json</code>, a link to a screen that doesn’t exist is a
          TypeScript error. The types are generated while{' '}
          <code>expo start</code> runs.
        </Deepdive>
        <Exercise
          id="ans-stack-params"
          prompt={
            <>
              After a successful borrow, go to the Loans tab in such a way that
              Back doesn’t return to the borrow screen.
            </>
          }
        >
          <Tsx code={`router.replace("/loans");`} />
        </Exercise>
      </Topic>

      <Topic id="native-tabs" no="17" title="Native Tabs">
        <Tags level="Beginner" badges={['Stable in SDK 58']} />
        <p>
          <code>NativeTabs</code> uses the system’s own tab bar. That gets you
          Liquid Glass on iOS 26 and Material styling on Android, along with
          standard habits such as tapping the active tab to scroll to the top.
        </p>
        <Tsx
          code={`// src/app/(tabs)/_layout.tsx
import { NativeTabs } from "expo-router/native-tabs";

export default function TabsLayout() {
  const dueSoon = 2; // from your loans query

  return (
    <NativeTabs minimizeBehavior="onScrollDown">
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Catalog</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="books.vertical" md="menu_book" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="loans">
        <NativeTabs.Trigger.Label>Loans</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="clock" md="schedule" />
        {dueSoon > 0 && <NativeTabs.Trigger.Badge>{String(dueSoon)}</NativeTabs.Trigger.Badge>}
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="account">
        <NativeTabs.Trigger.Label>Account</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="person" md="person" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}`}
        />
        <p>
          <code>sf</code> is an SF Symbol name for iOS and <code>md</code> a
          Material Symbol name for Android.
        </p>
        <h4>Where does a detail screen go?</h4>
        <p>
          It depends on whether the tab bar should stay visible. Put{' '}
          <code>books/[id]</code> next to <code>(tabs)</code> and it covers the
          tabs. Put a stack <em>inside</em> a tab and the bar remains:
        </p>
        <Bash
          code={`src/app/(tabs)/
  _layout.tsx
  (catalog)/
    _layout.tsx        # a Stack, giving this tab a header and its own history
    index.tsx
    books/[id].tsx     # opens with the tab bar still showing
  loans.tsx`}
        />
        <Callout variant="warn">
          Native tabs have no header of their own, so give a tab a Stack layout
          if you want a title. All tab screens render at startup, and you can’t
          add or remove tabs while the app runs without resetting their state.
          Android shows at most five.
        </Callout>
        <Callout>
          Want a tab bar you draw yourself? Use the JavaScript tabs from{' '}
          <code>expo-router/js-tabs</code>, or the unstyled ones in{' '}
          <code>expo-router/ui</code>. In SDK 55 to 57, native tabs were
          imported from <code>expo-router/unstable-native-tabs</code>.
        </Callout>
      </Topic>

      <Topic id="modals-sheets" no="18" title="Modals & Sheets">
        <Tags level="Intermediate" />
        <p>
          A modal is an ordinary route presented differently. Because it’s a
          route, it has a URL, the Android back button closes it, and you can
          test it like any other screen.
        </p>
        <Tsx
          code={`// src/app/_layout.tsx
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="borrow/[id]"
        options={{
          title: "Borrow",
          presentation: "formSheet",
          sheetAllowedDetents: [0.4, 0.9], // opens at 40% height, drags up to 90%
          sheetGrabberVisible: true,
        }}
      />
    </Stack>
  );
}`}
        />
        <Tsx
          code={`// src/app/borrow/[id].tsx
import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "@/components/Button";

export default function BorrowSheet() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.sheet}>
      <Text>Borrow book {id} for 14 days?</Text>
      <Button label="Confirm" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({ sheet: { padding: 24, gap: 16 } });`}
        />
        <RefTable
          headers={['presentation', 'Use it for']}
          rows={[
            [<code>card</code>, 'The default push'],
            [<code>modal</code>, 'A separate task, such as writing a review'],
            [
              <code>formSheet</code>,
              'A short choice that keeps the screen behind visible',
            ],
            [
              <code>transparentModal</code>,
              'Your own dialog drawn over the current screen',
            ],
            [
              <code>fullScreenModal</code>,
              'Camera or onboarding, with no swipe to dismiss',
            ],
          ]}
        />
        <Callout>
          For a yes/no question you don’t need a screen at all:{' '}
          <code>Alert.alert(title, message, buttons)</code> shows the system
          dialog.
        </Callout>
      </Topic>

      <Topic id="protected-routes" no="19" title="Auth & Protected Routes">
        <Tags level="Intermediate" badges={['redirectTo: SDK 58']} />
        <p>
          Some screens are for members only. Rather than checking the session in
          each one, wrap them in <code>Stack.Protected</code>. When{' '}
          <code>guard</code> is false those screens can’t be opened, not even by
          a deep link.
        </p>
        <p>
          First, a session kept in the phone’s encrypted storage (more on that
          in Topic 23):
        </p>
        <Tsx
          code={`// src/lib/session.tsx
import * as SecureStore from "expo-secure-store";
import { createContext, use, useState, type ReactNode } from "react";

const KEY = "session.token";

type Session = {
  token: string | null;
  signIn: (token: string) => void;
  signOut: () => void;
};

const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  // getItem is synchronous, so the first render already knows who is signed in
  const [token, setToken] = useState(() => SecureStore.getItem(KEY));

  const value: Session = {
    token,
    signIn: (next) => {
      SecureStore.setItem(KEY, next);
      setToken(next);
    },
    signOut: () => {
      void SecureStore.deleteItemAsync(KEY);
      setToken(null);
    },
  };

  return <SessionContext value={value}>{children}</SessionContext>;
}

export function useSession() {
  const session = use(SessionContext);
  if (!session) throw new Error("useSession needs a SessionProvider above it");
  return session;
}`}
        />
        <Tsx
          code={`// src/app/_layout.tsx
import { Stack } from "expo-router";
import { SessionProvider, useSession } from "@/lib/session";

export default function RootLayout() {
  return (
    <SessionProvider>
      <RootStack />
    </SessionProvider>
  );
}

function RootStack() {
  const { token } = useSession();
  return (
    <Stack>
      <Stack.Protected guard={token !== null} redirectTo="sign-in">
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="borrow/[id]" options={{ presentation: "formSheet" }} />
      </Stack.Protected>

      <Stack.Protected guard={token === null}>
        <Stack.Screen name="sign-in" options={{ title: "Sign in" }} />
      </Stack.Protected>
    </Stack>
  );
}`}
        />
        <p>
          There’s no <code>router.replace</code> after signing in. Calling{' '}
          <code>signIn(token)</code> changes the guards, and the router moves to
          the screens that are now allowed.
        </p>
        <Callout variant="warn">
          <strong>This is convenience, not security.</strong> The app runs on a
          device you don’t control. The API must still check the token on every
          request, as the .NET Web API tutorial does.
        </Callout>
        <Callout>
          <code>redirectTo</code> takes the <em>route name</em> of a screen in
          the same navigator, not a URL. Without it, trying to open a protected
          screen does nothing.
        </Callout>
        <Exercise
          id="ans-protected"
          prompt={
            <>
              Staff members get an extra <code>admin</code> screen. Protect it
              so that only signed-in staff can open it.
            </>
          }
        >
          <Tsx
            code={`<Stack.Protected guard={token !== null} redirectTo="sign-in">
  <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
  <Stack.Protected guard={isStaff} redirectTo="(tabs)">
    <Stack.Screen name="admin" />
  </Stack.Protected>
</Stack.Protected>`}
          />
          <p>
            Guards nest. The outermost one that fails decides where the visitor
            is sent.
          </p>
        </Exercise>
      </Topic>

      <Topic id="deep-links" no="20" title="Deep Links & Error Screens">
        <Tags level="Intermediate" />
        <p>
          Since every screen has a URL, every screen can be opened from outside
          the app: from a notification, an email or a QR code on a shelf. There
          are two kinds of link:
        </p>
        <RefTable
          headers={['', 'Custom scheme', 'Universal / App Links']}
          rows={[
            [
              'Looks like',
              <code>library://books/3</code>,
              <code>https://maplelibrary.example/books/3</code>,
            ],
            [
              'Without the app installed',
              'Fails',
              'Opens the page on your website',
            ],
            [
              'Setup',
              <>
                <code>scheme</code> in app.json
              </>,
              'app.json plus a verification file on your domain',
            ],
          ]}
        />
        <Json
          code={`// app.json
{
  "expo": {
    "scheme": "library",
    "ios": { "associatedDomains": ["applinks:maplelibrary.example"] },
    "android": {
      "intentFilters": [
        {
          "action": "VIEW",
          "autoVerify": true,
          "data": [{ "scheme": "https", "host": "maplelibrary.example", "pathPrefix": "/books" }],
          "category": ["BROWSABLE", "DEFAULT"]
        }
      ]
    }
  }
}`}
        />
        <Bash
          code={`npx uri-scheme open "library://books/3" --android   # try one out`}
        />
        <h4>Make Back work</h4>
        <p>
          A deep link can open a book with nothing underneath it. Setting an{' '}
          <code>anchor</code> puts the tabs below, so Back has somewhere to go:
        </p>
        <Tsx
          code={`// in src/app/_layout.tsx
export const unstable_settings = { anchor: "(tabs)" };`}
        />
        <h4>When something goes wrong</h4>
        <Tsx
          code={`// src/app/+not-found.tsx
import { Link, Stack } from "expo-router";
import { Text, View } from "react-native";

export default function NotFound() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Stack.Screen options={{ title: "Not found" }} />
      <Text>That page isn't on our shelves.</Text>
      <Link href="/">Back to the catalog</Link>
    </View>
  );
}`}
        />
        <p>
          Any route or layout can also export an <code>ErrorBoundary</code>. If
          a screen below it throws while rendering, this is shown instead of the
          whole app closing:
        </p>
        <Tsx
          code={`// src/components/ScreenError.tsx
import type { ErrorBoundaryProps } from "expo-router";
import { Text, View } from "react-native";
import { Button } from "@/components/Button";

export function ScreenError({ error, retry }: ErrorBoundaryProps) {
  return (
    <View style={{ flex: 1, padding: 24, gap: 12, justifyContent: "center" }}>
      <Text role="alert">Something went wrong: {error.message}</Text>
      <Button label="Try again" onPress={() => void retry()} />
    </View>
  );
}

// then, in any route or layout file:
// export { ScreenError as ErrorBoundary } from "@/components/ScreenError";`}
        />
      </Topic>

      <ModuleTitle>Part 4 — Data & Storage</ModuleTitle>

      <Topic id="fetching" no="21" title="Fetching from an API">
        <Tags level="Beginner" />
        <p>
          <code>fetch</code> works as it does in a browser, with one relief:
          there’s <strong>no CORS</strong>, because that’s a browser rule. We’ll
          use the Library API from the .NET Web API tutorial. Put the details in
          one small client:
        </p>
        <Tsx
          code={`// src/lib/api.ts
import type { Book } from "@/lib/types";

const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

export class ApiError extends Error {
  constructor(readonly status: number) {
    super(\`Request failed with status \${status}\`);
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(\`\${BASE_URL}\${path}\`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init.headers },
  });
  // fetch only rejects when the network fails; a 404 or 500 still resolves
  if (!res.ok) throw new ApiError(res.status);
  return (await res.json()) as T;
}

export const api = {
  books: (signal?: AbortSignal) => request<Book[]>("/api/books", { signal }),
  book: (id: number, signal?: AbortSignal) => request<Book>(\`/api/books/\${id}\`, { signal }),
  borrow: (bookId: number, requestId?: string) =>
    request<{ id: number }>("/api/loans", {
      method: "POST",
      body: JSON.stringify({ bookId }),
      headers: requestId ? { "Idempotency-Key": requestId } : undefined,
    }),
};`}
        />
        <Callout variant="warn">
          <strong>“Network request failed” on localhost.</strong> On a phone,{' '}
          <code>localhost</code> means the phone. Use your computer’s address on
          the network, such as <code>http://192.168.1.20:5000</code>, or{' '}
          <code>http://10.0.2.2:5000</code> from the Android emulator. The iOS
          simulator is the exception: there <code>localhost</code> does reach
          your Mac. Release builds block plain <code>http://</code> by default,
          so use HTTPS in production.
        </Callout>
        <h4>Loading, error, data</h4>
        <p>
          Mobile networks drop out in lifts and tunnels, so handle all the
          states from the start. Doing it by hand looks like this:
        </p>
        <Tsx
          code={`// src/lib/use-books.ts
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { Book } from "@/lib/types";

export function useBooks() {
  const [books, setBooks] = useState<Book[]>();
  const [error, setError] = useState<unknown>();

  useEffect(() => {
    const controller = new AbortController();
    api
      .books(controller.signal)
      .then(setBooks)
      .catch((e: unknown) => {
        if (!controller.signal.aborted) setError(e);
      });
    return () => controller.abort(); // the screen closed before the answer came
  }, []);

  return { books, error, loading: !books && !error };
}`}
        />
        <p>
          That’s a lot of code, and it still has no caching, retry or refresh.
          The next topic replaces it.
        </p>
      </Topic>

      <Topic id="tanstack-query" no="22" title="TanStack Query on Mobile">
        <Tags level="Intermediate" />
        <p>
          TanStack Query works the same as on the web, but two of its automatic
          behaviours listen to browser events that don’t exist here: refetching
          when the window gets focus, and pausing while offline. You connect
          them once:
        </p>
        <Bash
          code={`npm install @tanstack/react-query
npx expo install @react-native-community/netinfo`}
        />
        <Tsx
          code={`// src/lib/query.ts
import NetInfo from "@react-native-community/netinfo";
import { focusManager, onlineManager, QueryClient } from "@tanstack/react-query";
import { AppState } from "react-native";

export const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 2 } },
});

// "window focus" on a phone means the app came back to the foreground
AppState.addEventListener("change", (state) => focusManager.setFocused(state === "active"));

// pause requests while offline, and resume them on reconnect
onlineManager.setEventListener((setOnline) =>
  NetInfo.addEventListener((state) => setOnline(state.isConnected !== false)),
);`}
        />
        <Tsx
          code={`// src/app/(tabs)/index.tsx
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ActivityIndicator, FlatList, Text } from "react-native";
import { BookLink } from "@/components/BookLink";
import { Button } from "@/components/Button";
import { api } from "@/lib/api";

export default function CatalogScreen() {
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["books"],
    queryFn: ({ signal }) => api.books(signal),
  });
  const [refreshing, setRefreshing] = useState(false);

  if (isPending) return <ActivityIndicator style={{ flex: 1 }} />;
  if (isError && !data) return <Button label="Couldn't load books. Try again" onPress={() => void refetch()} />;

  async function onRefresh() {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(book) => String(book.id)}
      renderItem={({ item }) => <BookLink book={item} />}
      refreshing={refreshing}
      onRefresh={onRefresh}
      ListEmptyComponent={<Text>The catalog is empty.</Text>}
      contentInsetAdjustmentBehavior="automatic"
    />
  );
}`}
        />
        <Callout>
          <strong>Why not</strong> <code>refreshing={'{isRefetching}'}</code>?
          That’s also true for background refetches, so the spinner would drop
          down by itself each time the app is opened. Keep separate state for a
          pull the person made.
        </Callout>
        <h4>Instant feedback with an optimistic update</h4>
        <Tsx
          code={`// src/lib/use-borrow.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Book } from "@/lib/types";

export function useBorrow() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (bookId: number) => api.borrow(bookId),
    onMutate: async (bookId) => {
      await client.cancelQueries({ queryKey: ["books"] });
      const before = client.getQueryData<Book[]>(["books"]);
      client.setQueryData<Book[]>(["books"], (books) =>
        books?.map((b) => (b.id === bookId ? { ...b, copiesAvailable: b.copiesAvailable - 1 } : b)),
      );
      return { before };
    },
    // someone else took the last copy: put the old numbers back
    onError: (_error, _bookId, context) => client.setQueryData(["books"], context?.before),
    onSettled: () => client.invalidateQueries({ queryKey: ["books"] }),
  });
}`}
        />
        <Exercise
          id="ans-tanstack-query"
          prompt={
            <>
              Screens in a stack stay mounted, so going back to the catalog
              doesn’t refetch it. Refresh old data whenever the screen is
              focused again.
            </>
          }
        >
          <Tsx
            code={`// src/lib/use-refresh-on-focus.ts
import { useQueryClient, type QueryKey } from "@tanstack/react-query";
import { useFocusEffect } from "expo-router";
import { useCallback, useRef } from "react";

export function useRefreshOnFocus(queryKey: QueryKey) {
  const client = useQueryClient();
  const firstTime = useRef(true);
  const key = JSON.stringify(queryKey);

  useFocusEffect(
    useCallback(() => {
      if (firstTime.current) {
        firstTime.current = false; // mounting already fetched
        return;
      }
      void client.refetchQueries({ queryKey: JSON.parse(key) as QueryKey, stale: true });
    }, [client, key]),
  );
}`}
          />
        </Exercise>
      </Topic>

      <Topic id="local-storage" no="23" title="Key-Value & Secure Storage">
        <Tags level="Beginner" />
        <p>
          Pick storage by what you’re storing, not by what you used last time:
        </p>
        <RefTable
          headers={['What', 'Where', 'Example']}
          rows={[
            [
              'Secrets',
              <code>expo-secure-store</code>,
              'Session token, refresh token',
            ],
            [
              'Small settings',
              <code>expo-sqlite/kv-store</code>,
              'Theme, last search',
            ],
            [
              'Lists you filter, sort or join',
              <code>expo-sqlite</code>,
              'Saved books, unsent changes',
            ],
            ['Large files', <code>expo-file-system</code>, 'E-books, photos'],
          ]}
        />
        <h4>Settings</h4>
        <p>
          The key-value store that comes with <code>expo-sqlite</code> has the
          same API as the well-known AsyncStorage, plus synchronous versions. So
          a setting can be ready for the very first render, with no flash:
        </p>
        <Tsx
          code={`// src/lib/settings.ts
import Storage from "expo-sqlite/kv-store";

type ThemeSetting = "light" | "dark" | "system";

export function readTheme(): ThemeSetting {
  const saved = Storage.getItemSync("theme");
  return saved === "light" || saved === "dark" ? saved : "system";
}

export function saveTheme(theme: ThemeSetting) {
  Storage.setItemSync("theme", theme);
}`}
        />
        <h4>Secrets</h4>
        <p>
          <code>expo-secure-store</code> uses the iOS Keychain and the Android
          Keystore, so values are encrypted by the operating system:
        </p>
        <Tsx
          code={`// src/lib/token.ts
import * as SecureStore from "expo-secure-store";

const KEY = "session.token"; // letters, digits, ".", "-" and "_" only

export const saveToken = (token: string) =>
  SecureStore.setItemAsync(KEY, token, {
    // still readable by a background task while the phone is locked
    keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK,
  });

export const readToken = () => SecureStore.getItemAsync(KEY);
export const clearToken = () => SecureStore.deleteItemAsync(KEY);`}
        />
        <Callout variant="warn">
          <strong>Never keep tokens in the key-value store.</strong> It’s an
          unencrypted file. And keep SecureStore values small: some iOS versions
          have rejected values over about 2 KB.
        </Callout>
        <Callout>
          <strong>A surprise worth knowing:</strong> on iOS, Keychain values
          survive deleting the app. Reinstall it and the old token is still
          there, so be ready for a token the server no longer accepts.
        </Callout>
      </Topic>

      <Topic id="sqlite" no="24" title="SQLite on the Device">
        <Tags level="Intermediate" />
        <p>
          <code>expo-sqlite</code> gives you a real SQL database on the phone.
          Most of what the SQL tutorial teaches — joins, indexes, transactions —
          works here. Members can save books to read about later, even offline.
        </p>
        <h4>Create tables with migrations</h4>
        <p>
          You can’t reset a database that lives on someone’s phone. Instead you
          bring each one up to date, step by step. SQLite has a built-in number
          for this called <code>user_version</code>:
        </p>
        <Tsx
          code={`// src/lib/db.ts
import type { SQLiteDatabase } from "expo-sqlite";

// Only ever add to the end. Never edit a step that has been released.
const migrations = [
  \`CREATE TABLE saved_books (
     id INTEGER PRIMARY KEY,
     title TEXT NOT NULL,
     author TEXT NOT NULL,
     saved_at TEXT NOT NULL DEFAULT (datetime('now'))
   );\`,
  \`ALTER TABLE saved_books ADD COLUMN note TEXT;\`,
];

export async function migrate(db: SQLiteDatabase) {
  await db.execAsync("PRAGMA journal_mode = WAL;"); // reads don't wait for writes
  const row = await db.getFirstAsync<{ user_version: number }>("PRAGMA user_version");

  for (let v = row?.user_version ?? 0; v < migrations.length; v++) {
    await db.withTransactionAsync(async () => {
      await db.execAsync(migrations[v]);
      await db.execAsync(\`PRAGMA user_version = \${v + 1}\`);
    });
  }
}`}
        />
        <Tsx
          code={`// src/components/AppProviders.tsx
import { QueryClientProvider } from "@tanstack/react-query";
import { SQLiteProvider } from "expo-sqlite";
import type { ReactNode } from "react";
import { migrate } from "@/lib/db";
import { queryClient } from "@/lib/query";

// children wait until the migrations have finished
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <SQLiteProvider databaseName="library.db" onInit={migrate}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </SQLiteProvider>
  );
}`}
        />
        <h4>Read and write</h4>
        <Tsx
          code={`// src/lib/saved-books.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSQLiteContext } from "expo-sqlite";
import type { Book } from "@/lib/types";

type SavedBook = { id: number; title: string; author: string; note: string | null };

export function useSavedBooks() {
  const db = useSQLiteContext();
  return useQuery({
    queryKey: ["saved-books"],
    queryFn: () => db.getAllAsync<SavedBook>("SELECT id, title, author, note FROM saved_books ORDER BY saved_at DESC"),
    networkMode: "always", // it's a local file, so run it offline too
  });
}

export function useSaveBook() {
  const db = useSQLiteContext();
  const client = useQueryClient();
  return useMutation({
    networkMode: "always",
    mutationFn: (book: Book) =>
      db.runAsync("INSERT OR IGNORE INTO saved_books (id, title, author) VALUES (?, ?, ?)", book.id, book.title, book.author),
    onSuccess: () => client.invalidateQueries({ queryKey: ["saved-books"] }),
  });
}`}
        />
        <Callout variant="warn">
          <strong>Always pass values with ?</strong> and never build SQL by
          joining strings. “Alice’s Adventures in Wonderland” has an apostrophe
          that would break the query, and someone else’s input could do worse.{' '}
          <code>execAsync</code> doesn’t accept parameters at all, so keep it
          for fixed SQL such as migrations.
        </Callout>
        <Exercise
          id="ans-sqlite"
          prompt={
            <>
              Add a step that makes sorting by <code>saved_at</code> fast, and
              write the query that counts saved books per author.
            </>
          }
        >
          <Tsx
            code={`// a third entry at the end of migrations
\`CREATE INDEX ix_saved_books_saved_at ON saved_books (saved_at);\`

const rows = await db.getAllAsync<{ author: string; count: number }>(
  "SELECT author, COUNT(*) AS count FROM saved_books GROUP BY author ORDER BY count DESC",
);`}
          />
        </Exercise>
      </Topic>

      <Topic id="offline-first" no="25" title="Offline-First & Sync">
        <Tags level="Advanced" />
        <p>
          “Offline-first” means the app opens and works with no connection, and
          catches up later. There are two halves, and reading is much easier
          than writing.
        </p>
        <h4>Reading: keep the query cache on disk</h4>
        <Bash
          code={`npm install @tanstack/react-query-persist-client @tanstack/query-async-storage-persister`}
        />
        <Tsx
          code={`// src/components/OfflineProvider.tsx
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import Storage from "expo-sqlite/kv-store";
import type { ReactNode } from "react";
import { queryClient } from "@/lib/query";

const DAY = 24 * 60 * 60 * 1000;
const persister = createAsyncStoragePersister({ storage: Storage });

// must be at least as long as maxAge, or data is dropped before it is saved
queryClient.setDefaultOptions({ queries: { staleTime: 60_000, gcTime: 7 * DAY } });

export function OfflineProvider({ children }: { children: ReactNode }) {
  return (
    <PersistQueryClientProvider client={queryClient} persistOptions={{ persister, maxAge: 7 * DAY }}>
      {children}
    </PersistQueryClientProvider>
  );
}`}
        />
        <p>
          Now the catalog appears at once from the last visit and refreshes when
          there’s a connection. For many apps this is all the offline support
          they need.
        </p>
        <h4>Writing: an outbox</h4>
        <p>
          For changes made offline, don’t send the request directly. Save the{' '}
          <em>intention</em> in a table, show it as pending, and let a sync
          function send it. Each entry gets an id created on the phone:
        </p>
        <Tsx
          code={`// src/lib/outbox.ts
import * as Crypto from "expo-crypto";
import type { SQLiteDatabase } from "expo-sqlite";
import { api, ApiError } from "@/lib/api";

// migration: CREATE TABLE outbox (id TEXT PRIMARY KEY, book_id INTEGER NOT NULL, error TEXT);
type Entry = { id: string; book_id: number };

export async function queueBorrow(db: SQLiteDatabase, bookId: number) {
  await db.runAsync("INSERT INTO outbox (id, book_id) VALUES (?, ?)", Crypto.randomUUID(), bookId);
}

export async function syncOutbox(db: SQLiteDatabase) {
  const entries = await db.getAllAsync<Entry>("SELECT id, book_id FROM outbox WHERE error IS NULL ORDER BY rowid");

  for (const entry of entries) {
    try {
      await api.borrow(entry.book_id, entry.id);
      await db.runAsync("DELETE FROM outbox WHERE id = ?", entry.id);
    } catch (e) {
      // 409: the last copy is gone. Retrying won't help, so show it to the member.
      if (e instanceof ApiError && e.status === 409) {
        await db.runAsync("UPDATE outbox SET error = ? WHERE id = ?", "No copies left", entry.id);
        continue;
      }
      return; // offline or a server problem: stop, keep the order, try again later
    }
  }
}`}
        />
        <Callout variant="warn">
          <strong>Why send the id?</strong> The connection can drop{' '}
          <em>after</em> the server saved the loan but <em>before</em> the reply
          arrived. The app then tries again and borrows twice. If the server
          remembers the <code>Idempotency-Key</code>, the second request returns
          the first result instead of creating another loan.
        </Callout>
        <p>
          Run <code>syncOutbox</code> when the app starts, when it reconnects,
          when it returns to the foreground, and in a background task (Topic
          30). Make sure two runs can’t overlap.
        </p>
        <Deepdive>
          <strong>Decide who wins.</strong> Two devices can change the same
          thing while offline. For a loan, the server must decide, because there
          is only one copy of Moby-Dick. For a personal note, “the last change
          wins” is usually fine. Let the rule for each kind of data come from
          what it means, and always tell the member when a pending action was
          refused.
        </Deepdive>
      </Topic>

      <Topic id="files" no="26" title="Files & Sharing">
        <Tags level="Intermediate" badges={['Async write: SDK 58']} />
        <p>
          <code>expo-file-system</code> works with <code>File</code> and{' '}
          <code>Directory</code> objects. Two locations matter:
        </p>
        <RefTable
          headers={['Location', 'Kept?', 'Use for']}
          rows={[
            [
              <code>Paths.document</code>,
              'Until the app is removed; included in backups',
              'Things the member made or downloaded on purpose',
            ],
            [
              <code>Paths.cache</code>,
              'The system may delete it when space is low',
              'Anything you can download or create again',
            ],
          ]}
        />
        <p>
          Here a member exports their reading history as a CSV and opens the
          share sheet:
        </p>
        <Tsx
          code={`// src/lib/export-history.ts
import { File, Paths } from "expo-file-system";
import * as Sharing from "expo-sharing";

type HistoryRow = { title: string; borrowedOn: string };

export async function shareHistory(rows: HistoryRow[]) {
  const lines = rows.map((r) => \`"\${r.title.replaceAll('"', '""')}",\${r.borrowedOn}\`);

  const file = new File(Paths.cache, "reading-history.csv");
  await file.write(["title,borrowed_on", ...lines].join("\\n"));

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(file.uri, { mimeType: "text/csv" });
  }
}`}
        />
        <Tsx
          code={`// src/lib/download-book.ts
import { Directory, File, Paths } from "expo-file-system";

export async function downloadBook(id: number, url: string) {
  const folder = new Directory(Paths.document, "books");
  folder.create({ idempotent: true, intermediates: true }); // fine if it exists

  const file = new File(folder, \`\${id}.epub\`);
  if (file.exists) return file;
  return File.downloadFileAsync(url, file);
}`}
        />
        <Callout variant="warn">
          <strong>Store relative paths, not full ones.</strong> On iOS the path
          to your app’s folder can change when the app updates. Save{' '}
          <code>books/3.epub</code> in the database and join it with{' '}
          <code>Paths.document</code> when you need it.
        </Callout>
        <Callout variant="new">
          <strong>Changed in SDK 58:</strong> <code>file.write()</code> now
          returns a promise. Code that didn’t await it can read a half-written
          file. Await it, or use <code>writeSync()</code>.
        </Callout>
      </Topic>

      <ModuleTitle>Part 5 — Device Features</ModuleTitle>

      <Topic id="camera-permissions" no="27" title="Permissions & the Camera">
        <Tags level="Intermediate" />
        <p>
          Camera, location and notifications need the person’s consent, and you
          get few chances to ask. On iOS the system dialog appears{' '}
          <strong>once</strong>. After a “no”, the only way back is the Settings
          app. So ask at the moment the feature is used, and say why.
        </p>
        <p>
          The text iOS shows is part of the app itself, set by the package’s
          config plugin:
        </p>
        <Json
          code={`// app.json
{
  "expo": {
    "plugins": [
      ["expo-camera", {
        "cameraPermission": "Maple Library uses the camera to scan the barcode on a book.",
        "recordAudioAndroid": false
      }]
    ]
  }
}`}
        />
        <p>
          A permission has three outcomes to design for: not asked yet, granted,
          and refused for good.
        </p>
        <Tsx
          code={`// src/components/BarcodeScanner.tsx
import { CameraView, useCameraPermissions } from "expo-camera";
import { useIsFocused } from "expo-router";
import { useRef } from "react";
import { Linking, StyleSheet, Text, View } from "react-native";
import { Button } from "@/components/Button";

export function BarcodeScanner({ onScan }: { onScan: (isbn: string) => void }) {
  const [permission, requestPermission] = useCameraPermissions();
  const focused = useIsFocused();
  const handled = useRef(false);

  if (!permission) return null; // still checking

  if (!permission.granted) {
    return (
      <View style={styles.message}>
        <Text>Scan a book's barcode to find it in the catalog.</Text>
        {permission.canAskAgain ? (
          <Button label="Use the camera" onPress={() => void requestPermission()} />
        ) : (
          <Button label="Open Settings" onPress={() => void Linking.openSettings()} />
        )}
      </View>
    );
  }

  if (!focused) return null; // only one preview can run at a time

  return (
    <CameraView
      style={styles.camera}
      barcodeScannerSettings={{ barcodeTypes: ["ean13"] }} // the type used for ISBNs
      onBarcodeScanned={({ data }) => {
        if (handled.current) return; // fires many times per second
        handled.current = true;
        onScan(data);
      }}
    />
  );
}

const styles = StyleSheet.create({
  camera: { flex: 1 },
  message: { flex: 1, justifyContent: "center", padding: 24, gap: 16 },
});`}
        />
        <Callout variant="warn">
          <strong>Always offer another way.</strong> Someone who refuses the
          camera should still be able to type the ISBN. App review also checks
          that your app keeps working after a “no”.
        </Callout>
        <Callout>
          Changing permission text is a native change. It needs a new build, not
          just a reload.
        </Callout>
      </Topic>

      <Topic id="image-picker" no="28" title="Picking & Uploading Photos">
        <Tags level="Intermediate" />
        <p>
          To let someone <em>choose</em> a photo, open the system picker. It
          runs outside your app and only hands over what was chosen, so picking
          an image doesn’t need access to the whole photo library.
        </p>
        <Bash
          code={`npx expo install expo-image-picker expo-image-manipulator`}
        />
        <Tsx
          code={`// src/lib/cover-upload.ts
import { File, UploadType } from "expo-file-system";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import * as ImagePicker from "expo-image-picker";

export async function pickCover(): Promise<string | null> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsEditing: true,
    quality: 1,
  });
  if (result.canceled) return null;

  // a phone photo can be 5 MB and 4000 px wide; a cover needs far less
  const image = await ImageManipulator.manipulate(result.assets[0].uri).resize({ width: 1000 }).renderAsync();
  const saved = await image.saveAsync({ format: SaveFormat.JPEG, compress: 0.8 });
  return saved.uri;
}

export async function uploadCover(bookId: number, uri: string, token: string) {
  const res = await new File(uri).upload(\`\${process.env.EXPO_PUBLIC_API_URL}/api/books/\${bookId}/cover\`, {
    httpMethod: "POST",
    uploadType: UploadType.MULTIPART,
    fieldName: "cover", // must match the parameter name on the server
    mimeType: "image/jpeg",
    headers: { Authorization: \`Bearer \${token}\` },
  });
  if (res.status >= 400) throw new Error(\`Upload failed with status \${res.status}\`);
}`}
        />
        <p>
          The server side is the <code>IFormFile cover</code> endpoint from the
          .NET Web API tutorial.
        </p>
        <Callout>
          To take a new photo, use <code>launchCameraAsync</code> with the same
          options. That one does need camera permission, and the iOS simulator
          has no camera.
        </Callout>
        <Callout variant="warn">
          Android may close your app to free memory while the picker is open.
          When it restarts, <code>ImagePicker.getPendingResultAsync()</code>{' '}
          returns the photo that would otherwise be lost.
        </Callout>
      </Topic>

      <Topic id="notifications" no="29" title="Notifications">
        <Tags level="Intermediate" />
        <p>There are two kinds, and they’re often confused:</p>
        <RefTable
          headers={['', 'Local', 'Push (remote)']}
          rows={[
            ['Sent by', 'The app itself, ahead of time', 'Your server'],
            ['Needs internet', 'No', 'Yes'],
            ['Example', '“Dracula is due tomorrow”', '“Your hold is ready”'],
            ['In Expo Go', 'Works', 'Not on Android'],
          ]}
        />
        <p>
          The due date is known when the book is borrowed, so a reminder can be
          local:
        </p>
        <Tsx
          code={`// src/lib/reminders.ts
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

// what to do if one arrives while the app is open
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function allowNotifications(): Promise<boolean> {
  if (Platform.OS === "android") {
    // the channel must exist before Android 13+ shows the permission prompt
    await Notifications.setNotificationChannelAsync("due-dates", {
      name: "Due dates",
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  return (await Notifications.requestPermissionsAsync()).granted;
}

export async function remindBeforeDue(loan: { id: number; bookId: number; title: string; dueOn: Date }) {
  const date = new Date(loan.dueOn);
  date.setDate(date.getDate() - 1);
  date.setHours(9, 0, 0, 0); // 9:00 the day before, in the phone's time zone
  if (date <= new Date()) return;

  await Notifications.scheduleNotificationAsync({
    identifier: \`loan-\${loan.id}\`, // scheduling again replaces it
    content: {
      title: "Due tomorrow",
      body: \`\${loan.title} is due back tomorrow.\`,
      data: { url: \`/books/\${loan.bookId}\` },
    },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date, channelId: "due-dates" },
  });
}

export const cancelReminder = (loanId: number) =>
  Notifications.cancelScheduledNotificationAsync(\`loan-\${loanId}\`);`}
        />
        <h4>Open the right screen on tap</h4>
        <p>
          Use this hook once, in a component inside the root layout. It also
          covers a tap that <em>started</em> the app:
        </p>
        <Tsx
          code={`// src/lib/use-notification-links.ts
import * as Notifications from "expo-notifications";
import { useRouter, type Href } from "expo-router";
import { useEffect } from "react";

export function useNotificationLinks() {
  const router = useRouter();
  const response = Notifications.useLastNotificationResponse();

  useEffect(() => {
    const url = response?.notification.request.content.data?.url;
    if (typeof url === "string" && url.startsWith("/")) router.push(url as Href);
  }, [response, router]);
}`}
        />
        <h4>Push</h4>
        <p>
          For push, the phone gets a token, your server stores it and later
          sends a message to it. Expo’s push service talks to Apple and Google
          for you:
        </p>
        <Tsx
          code={`// src/lib/push.ts
import Constants from "expo-constants";
import * as Notifications from "expo-notifications";
import { allowNotifications } from "@/lib/reminders";

export async function getPushToken(): Promise<string | null> {
  if (!(await allowNotifications())) return null;
  const projectId: string | undefined = Constants.expoConfig?.extra?.eas?.projectId;
  if (!projectId) throw new Error("Run eas init first");
  return (await Notifications.getExpoPushTokenAsync({ projectId })).data;
}`}
        />
        <Bash
          code={`# what your server sends when a hold is ready
POST https://exp.host/--/api/v2/push/send
Content-Type: application/json

{ "to": "ExponentPushToken[…]", "title": "Your hold is ready",
  "body": "Moby-Dick is waiting at Downtown.", "data": { "url": "/books/3" } }`}
        />
        <Callout variant="warn">
          <strong>Delivery isn’t guaranteed.</strong> Phones may delay or drop a
          push, so never make it the only place information appears. The Loans
          tab must show the same thing. Tokens change too: send the current one
          to your server at each start.
        </Callout>
      </Topic>

      <Topic id="background-tasks" no="30" title="Background Tasks">
        <Tags level="Advanced" />
        <p>
          When your app leaves the screen, the system soon pauses it. To do
          occasional work later, such as sending the outbox from Topic 25, you{' '}
          <em>ask</em> for time and the system decides when to give it.
        </p>
        <Bash
          code={`npx expo install expo-background-task expo-task-manager`}
        />
        <Tsx
          code={`// src/lib/background-sync.ts
import * as BackgroundTask from "expo-background-task";
import { openDatabaseAsync } from "expo-sqlite";
import * as TaskManager from "expo-task-manager";
import { syncOutbox } from "@/lib/outbox";

const TASK = "sync-outbox";

// At the top level of a file, not in a component:
// in the background, no component is ever rendered.
TaskManager.defineTask(TASK, async () => {
  try {
    const db = await openDatabaseAsync("library.db");
    await syncOutbox(db);
    return BackgroundTask.BackgroundTaskResult.Success;
  } catch {
    return BackgroundTask.BackgroundTaskResult.Failed;
  }
});

export const startBackgroundSync = () =>
  BackgroundTask.registerTaskAsync(TASK, { minimumInterval: 60 }); // minutes`}
        />
        <p>
          Import this file from the root layout so the task is defined every
          time the app’s code loads.
        </p>
        <Callout variant="warn">
          <strong>“Every 60 minutes” means “at most”.</strong> The minimum is 15
          minutes, and the system waits for enough battery and a network. iOS
          often runs tasks at night while charging. Treat it as a bonus on top
          of syncing when the app opens, never as a schedule.
        </Callout>
        <p>
          The iOS simulator can’t run these, so use a real device. In a
          development build,{' '}
          <code>BackgroundTask.triggerTaskWorkerForTestingAsync()</code> runs it
          right away.
        </p>
        <Exercise
          id="ans-background-tasks"
          prompt={
            <>
              A colleague suggests a background task to send the “due tomorrow”
              reminder. Why is a scheduled local notification better?
            </>
          }
        >
          <p>
            A background task might not run until after the book is due, or not
            at all. A scheduled notification is handed to the system in advance
            and appears on time, even offline and with the app closed.
          </p>
        </Exercise>
      </Topic>

      <Topic id="expo-ui" no="31" title="Native UI with Expo UI">
        <Tags level="Advanced" badges={['@expo/ui']} />
        <p>
          React Native’s own components are basic boxes that you style.{' '}
          <code>@expo/ui</code> gives you the platform’s finished ones: SwiftUI
          on iOS and Jetpack Compose on Android. A settings page is a good fit,
          because people expect it to look like the rest of their phone.
        </p>
        <Bash code={`npx expo install @expo/ui`} />
        <Tsx
          code={`// src/components/ReminderSettings.tsx
import { Column, Host, Slider, Switch, Text } from "@expo/ui";
import { useState } from "react";

export function ReminderSettings() {
  const [enabled, setEnabled] = useState(true);
  const [days, setDays] = useState(1);

  return (
    <Host matchContents={{ vertical: true }}>
      <Column spacing={12}>
        <Switch label="Remind me before a book is due" value={enabled} onValueChange={setEnabled} />
        <Text>{\`Days before: \${days}\`}</Text>
        <Slider min={1} max={7} step={1} value={days} onValueChange={setDays} disabled={!enabled} />
      </Column>
    </Host>
  );
}`}
        />
        <ul>
          <li>
            <strong>Host is the border.</strong> Everything inside is laid out
            by SwiftUI or Compose, not by flexbox, and every Expo UI component
            needs one above it.
          </li>
          <li>
            <strong>matchContents</strong> sizes the Host to what’s in it.
            Without it, give the Host a size through <code>style</code>.
          </li>
          <li>
            Import from <code>@expo/ui</code> for components that work on both
            platforms. For everything a platform offers, use{' '}
            <code>@expo/ui/swift-ui</code> or{' '}
            <code>@expo/ui/jetpack-compose</code> in <code>.ios.tsx</code> and{' '}
            <code>.android.tsx</code> files (Topic 12).
          </li>
        </ul>
        <Callout>
          <strong>When to use which?</strong> Expo UI for controls that should
          feel like the system: settings, pickers, menus. Ordinary views for
          anything with your own look, such as book cards.
        </Callout>
      </Topic>

      <Topic id="dom-components" no="32" title="DOM Components">
        <Tags level="Advanced" />
        <p>
          Sometimes you already have the thing you need, but it’s built for the
          web: a chart, a rich text editor, formatted articles. Put{' '}
          <code>&#39;use dom&#39;</code> at the top of a file and Expo renders
          that component in a web view, bundled with your app.
        </p>
        <Tsx
          code={`// src/components/dom/BookReview.tsx
"use dom";

import type { DOMProps } from "expo/dom";

type Props = {
  html: string; // from your own server, already sanitized
  onReport: (reason: string) => Promise<void>; // functions must be async
  dom?: DOMProps; // settings for the web view itself
};

export default function BookReview({ html, onReport }: Props) {
  return (
    <article style={{ fontFamily: "system-ui", padding: 16 }}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <button onClick={() => void onReport("spoiler")}>Report a spoiler</button>
    </article>
  );
}`}
        />
        <Tsx
          code={`// src/components/ReviewSection.tsx
import BookReview from "@/components/dom/BookReview";

export function ReviewSection({ html }: { html: string }) {
  return (
    <BookReview
      html={html}
      onReport={async (reason) => console.log("reported:", reason)} // runs on the native side
      dom={{ matchContents: true }}
    />
  );
}`}
        />
        <p>
          Props cross a border between two JavaScript worlds, so they must be
          plain data (strings, numbers, objects) or async functions. You can’t
          pass <code>children</code>, and React context doesn’t reach the other
          side.
        </p>
        <Callout>
          <strong>A real example:</strong> this portfolio has a mobile app too.
          Its lists and navigation are native, while the text of each tutorial —
          this page included — is the website’s own component, shown through a
          DOM component. One source, two apps.
        </Callout>
        <Callout variant="warn">
          A web view starts slower and uses more memory than native views. One
          per screen is fine. Never use one for each row of a list.
        </Callout>
      </Topic>

      <ModuleTitle>Part 6 — Motion & Performance</ModuleTitle>

      <Topic id="animations" no="33" title="Animations with Reanimated">
        <Tags level="Intermediate" badges={['Reanimated 4']} />
        <p>
          An animation gets 16 ms per frame at 60 Hz, and 8 ms at 120 Hz. If
          each frame waited for React to render, any slow work would make it
          stutter. <strong>Reanimated</strong> runs animations on the UI thread,
          so they stay smooth even when JavaScript is busy. It comes with the
          default Expo template.
        </p>
        <h4>Start with the simplest tool</h4>
        <p>
          <strong>1. CSS-style transitions</strong>, for when a style depends on
          state:
        </p>
        <Tsx
          code={`// src/components/ProgressBar.tsx
import { StyleSheet, View } from "react-native";
import Animated from "react-native-reanimated";

export function ProgressBar({ value }: { value: number }) {
  return (
    <View style={styles.track}>
      <Animated.View
        style={[
          styles.fill,
          { width: \`\${value * 100}%\`, transitionProperty: "width", transitionDuration: 300 },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 6, borderRadius: 3, backgroundColor: "#ddd", overflow: "hidden" },
  fill: { height: "100%", backgroundColor: "#047857" },
});`}
        />
        <p>
          <strong>2. Entering, exiting and layout animations</strong>, for items
          that appear, disappear or move:
        </p>
        <Tsx
          code={`// src/components/LoanItem.tsx
import type { ReactNode } from "react";
import Animated, { FadeIn, FadeOut, LinearTransition } from "react-native-reanimated";

export function LoanItem({ children }: { children: ReactNode }) {
  // when a book is returned it fades out and the others slide up
  return (
    <Animated.View entering={FadeIn} exiting={FadeOut} layout={LinearTransition}>
      {children}
    </Animated.View>
  );
}`}
        />
        <p>
          <strong>3. Shared values</strong>, for full control. A shared value is
          like a ref that the UI thread can read. Changing it doesn’t render the
          component again:
        </p>
        <Tsx
          code={`// src/components/PopStar.tsx
import { Pressable, Text } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from "react-native-reanimated";

export function PopStar({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  function handlePress() {
    scale.set(withSequence(withTiming(1.4, { duration: 100 }), withSpring(1)));
    onToggle();
  }

  return (
    <Pressable role="switch" aria-checked={on} aria-label="Wishlist" onPress={handlePress}>
      <Animated.View style={animatedStyle}>
        <Text style={{ fontSize: 28 }}>{on ? "★" : "☆"}</Text>
      </Animated.View>
    </Pressable>
  );
}`}
        />
        <Callout>
          <strong>Use .get() and .set()</strong> instead of <code>.value</code>.
          Both work, but the React Compiler (Topic 35) doesn’t allow changing a
          hook’s result directly.
        </Callout>
        <Callout variant="warn">
          <strong>Prefer transform and opacity.</strong> Animating{' '}
          <code>width</code> or <code>height</code> makes the layout run again
          on every frame. That’s fine for one progress bar, but not for a list.
        </Callout>
        <p>
          Some people get dizzy from movement. <code>useReducedMotion()</code>{' '}
          tells you if they turned on Reduce Motion, so you can swap a slide for
          a simple fade.
        </p>
      </Topic>

      <Topic id="gestures" no="34" title="Gestures & Haptics">
        <Tags level="Advanced" badges={['Gesture Handler 3']} />
        <p>
          For dragging, pinching and swiping, use{' '}
          <code>react-native-gesture-handler</code>. It recognizes gestures
          natively and works with Reanimated, so the view follows the finger
          without a trip through React. Wrap the app once:
        </p>
        <Tsx
          code={`// src/components/GestureRoot.tsx
import type { ReactNode } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export function GestureRoot({ children }: { children: ReactNode }) {
  return <GestureHandlerRootView style={{ flex: 1 }}>{children}</GestureHandlerRootView>;
}`}
        />
        <p>Here’s swipe-left-to-return on a loan, with a small vibration:</p>
        <Tsx
          code={`// src/components/SwipeToReturn.tsx
import * as Haptics from "expo-haptics";
import type { ReactNode } from "react";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

const THRESHOLD = -120;

export function SwipeToReturn({ onReturn, children }: { onReturn: () => void; children: ReactNode }) {
  const x = useSharedValue(0);

  function finish() {
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onReturn();
  }

  const pan = usePanGesture({
    activeOffsetX: [-15, 15], // start only after a clear sideways move…
    failOffsetY: [-10, 10], // …and leave vertical moves to the list
    onUpdate: (e) => {
      x.set(Math.min(0, e.translationX));
    },
    onDeactivate: (e) => {
      if (!e.canceled && e.translationX < THRESHOLD) {
        x.set(withTiming(-500));
        scheduleOnRN(finish); // back to the JS thread
      } else {
        x.set(withSpring(0));
      }
    },
  });

  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.get() }] }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={style}>{children}</Animated.View>
    </GestureDetector>
  );
}`}
        />
        <h4>What is a worklet?</h4>
        <p>
          The gesture callbacks and the function in{' '}
          <code>useAnimatedStyle</code> are <strong>worklets</strong>: small
          functions that Babel copies to the UI thread. They can use shared
          values, but they can’t call ordinary functions such as a state setter
          or <code>router.push</code>. To do that, pass the function to{' '}
          <code>scheduleOnRN</code>, with its arguments after it:{' '}
          <code>scheduleOnRN(setPage, 2)</code>.
        </p>
        <Callout variant="new">
          <strong>Coming from older versions?</strong> Gesture Handler 3 uses
          hooks (<code>usePanGesture</code>) instead of the{' '}
          <code>Gesture.Pan().onUpdate()</code> chain, and{' '}
          <code>scheduleOnRN(fn, arg)</code> replaces{' '}
          <code>runOnJS(fn)(arg)</code>.
        </Callout>
        <Callout variant="warn">
          <strong>A swipe is invisible.</strong> Always offer a visible “Return”
          button too. Many people won’t discover the swipe, and those using a
          screen reader can’t perform it.
        </Callout>
        <h4>Haptics</h4>
        <RefTable
          headers={['Call', 'When']}
          rows={[
            [
              <code>Haptics.selectionAsync()</code>,
              'Moving through options, like a picker',
            ],
            [<code>Haptics.impactAsync()</code>, 'Something snaps into place'],
            [
              <code>Haptics.notificationAsync()</code>,
              'An action succeeded or failed',
            ],
          ]}
        />
      </Topic>

      <Topic id="performance" no="35" title="Performance">
        <Tags level="Advanced" />
        <p>
          <strong>Measure in a release-like build first.</strong> Development
          mode adds checks that make everything slower, so a list that stutters
          there may be fine for your users:
        </p>
        <Bash
          code={`npx expo start --no-dev --minify             # quick check: production JavaScript
npx expo run:android --variant release       # the real thing
npx expo run:ios --configuration Release`}
        />
        <h4>Find out which thread is busy</h4>
        <RefTable
          headers={['Symptom', 'Likely cause', 'Fix']}
          rows={[
            [
              'Taps react late, but scrolling is smooth',
              'JS thread is busy',
              'Render less; move heavy work out of render',
            ],
            [
              'Scrolling itself stutters',
              'UI thread is busy',
              'Smaller images, fewer shadows and nested views',
            ],
            [
              'Blank rows on a fast scroll',
              'Rows render too slowly',
              'FlashList, simpler rows',
            ],
            [
              'Slow start',
              'Too much code or work at launch',
              'Look at the bundle; delay what isn’t needed yet',
            ],
          ]}
        />
        <h4>Let the React Compiler memoize</h4>
        <p>
          Turn it on in <code>app.json</code> and it adds the equivalent of{' '}
          <code>memo</code>, <code>useMemo</code> and <code>useCallback</code>{' '}
          for you:
        </p>
        <Json
          code={`{ "expo": { "experiments": { "reactCompiler": true } } }`}
        />
        <h4>FlashList for long lists</h4>
        <p>
          <code>FlatList</code> creates a new row for each item. FlashList{' '}
          <em>reuses</em> rows that scrolled off, which is much cheaper, and it
          accepts nearly the same props:
        </p>
        <Bash code={`npx expo install @shopify/flash-list`} />
        <Tsx
          code={`// src/components/BigCatalog.tsx
import { FlashList } from "@shopify/flash-list";
import { BookLink } from "@/components/BookLink";
import type { Book } from "@/lib/types";

export function BigCatalog({ books }: { books: Book[] }) {
  return (
    <FlashList
      data={books}
      keyExtractor={(book) => String(book.id)}
      renderItem={({ item }) => <BookLink book={item} />}
    />
  );
}`}
        />
        <Callout variant="warn">
          <strong>Reused rows keep their state.</strong> If a row has{' '}
          <code>useState(false)</code> for “expanded”, the next book shown in
          that row starts out expanded. Use FlashList’s{' '}
          <code>useRecyclingState</code>, which resets when the item changes.
          Version 2 no longer needs <code>estimatedItemSize</code>, so remove it
          if you copied an older example.
        </Callout>
        <h4>See what’s in your bundle</h4>
        <Bash
          code={`EXPO_ATLAS=true npx expo export --platform android
npx expo-atlas .expo/atlas.jsonl      # a map of every module and its size

# in PowerShell:  $env:EXPO_ATLAS="true"; npx expo export --platform android`}
        />
        <Exercise
          id="ans-performance"
          prompt={
            <>
              Typing in the search box lags with 5,000 books, because the filter
              runs on each key press. Fix it without a library.
            </>
          }
        >
          <Tsx
            code={`const [query, setQuery] = useState("");
const deferredQuery = useDeferredValue(query); // follows when React has time

const results = useMemo(() => filterBooks(books, deferredQuery), [books, deferredQuery]);`}
          />
          <p>
            The input shows <code>query</code> immediately, and the list catches
            up. With far more books, search in SQLite or on the server instead.
          </p>
        </Exercise>
      </Topic>

      <Topic id="debugging" no="36" title="Debugging">
        <Tags level="Beginner" />
        <p>
          Press <code>j</code> in the Expo terminal to open{' '}
          <strong>React Native DevTools</strong>. It looks like Chrome’s
          DevTools because it’s built from them: console, breakpoints, network,
          React components and a profiler.
        </p>
        <RefTable
          headers={['To open the developer menu', 'Do this']}
          rows={[
            ['On a phone', 'Shake it'],
            ['iOS simulator', 'Ctrl + Cmd + Z'],
            ['Android emulator', 'Ctrl + M (Cmd + M on a Mac)'],
            [
              'From the terminal',
              <>
                <code>m</code> in the Expo terminal
              </>,
            ],
          ]}
        />
        <h4>Which kind of error is it?</h4>
        <ul>
          <li>
            <strong>A red screen with a stack trace</strong> is a JavaScript
            error. Read the first line that names one of your own files.
          </li>
          <li>
            <strong>The app simply closes</strong> — that’s a native crash, and
            the JavaScript console won’t show it. Look in the device’s log:
          </li>
        </ul>
        <Bash
          code={`adb logcat *:E          # Android: errors only
# iOS: open Console.app on a Mac and pick the device`}
        />
        <h4>When nothing makes sense</h4>
        <Bash
          code={`npx expo start --clear        # clear Metro's cache
npx expo install --check      # find packages that don't match your SDK
npx expo-doctor               # check the project for common problems`}
        />
        <Callout>
          <strong>“Cannot find native module ‘ExpoCamera’”</strong> means the
          JavaScript is newer than the app on your phone. You added a native
          package and didn’t rebuild. Make a new development build.
        </Callout>
        <Callout>
          For crashes on other people’s phones you need a reporting service such
          as Sentry. Set it up before your first release, and upload source maps
          so the traces are readable.
        </Callout>
      </Topic>

      <ModuleTitle>Part 7 — Testing</ModuleTitle>

      <Topic id="unit-testing" no="37" title="Component Tests with Jest">
        <Tags level="Intermediate" badges={['Jest 30']} />
        <p>
          React Native apps are tested with Jest, because the{' '}
          <code>jest-expo</code> preset replaces the native parts with mocks.
          Tests run in Node, with no phone or emulator.
        </p>
        <Bash
          code={`npx expo install jest-expo jest @types/jest @testing-library/react-native --dev

# in PowerShell, quote the separator:
npx expo install jest-expo jest @types/jest @testing-library/react-native "--" --dev`}
        />
        <Json
          code={`// package.json
{
  "scripts": { "test": "jest" },
  "jest": {
    "preset": "jest-expo",
    "moduleNameMapper": { "^@/(.*)$": "<rootDir>/src/$1" }
  }
}`}
        />
        <p>
          Test what a person would notice. Find elements by role and name, then
          press them:
        </p>
        <Tsx
          code={`// src/__tests__/WishlistToggle-test.tsx
import { render, screen, userEvent } from "@testing-library/react-native";
import { WishlistToggle } from "@/components/WishlistToggle";

test("asks to add the book when pressed", async () => {
  const onChange = jest.fn();
  const user = userEvent.setup();
  await render(<WishlistToggle title="Dracula" on={false} onChange={onChange} />);

  const toggle = screen.getByRole("switch", { name: "Dracula on wishlist" });
  expect(toggle).not.toBeChecked();

  await user.press(toggle);
  expect(onChange).toHaveBeenCalledWith(true);
});`}
        />
        <h4>Mock at the edges</h4>
        <p>
          Replace the network and device features, and keep everything else
          real:
        </p>
        <Tsx
          code={`// src/__tests__/SignInForm-test.tsx
import { render, screen, userEvent } from "@testing-library/react-native";
import { SignInForm } from "@/components/SignInForm";

test("shows a message when the password is wrong", async () => {
  const user = userEvent.setup();
  const onSubmit = jest.fn().mockRejectedValue(new Error("401"));
  await render(<SignInForm onSubmit={onSubmit} />);

  await user.type(screen.getByLabelText("Email"), "ada@example.com");
  await user.type(screen.getByLabelText("Password"), "wrong");
  await user.press(screen.getByRole("button", { name: "Sign in" }));

  expect(await screen.findByRole("alert")).toHaveTextContent(/don't match/);
});`}
        />
        <Callout variant="warn">
          <strong>render is async</strong> in version 14 of Testing Library, so
          await it. And avoid <code>react-test-renderer</code>, which many older
          guides use: it’s deprecated and doesn’t support React 19.
        </Callout>
      </Topic>

      <Topic id="router-testing" no="38" title="Testing Navigation">
        <Tags level="Advanced" />
        <p>
          <code>expo-router/testing-library</code> runs a small app from a few
          routes that you describe, so you can test where a tap leads. The keys
          are file paths inside <code>src/app</code>:
        </p>
        <Tsx
          code={`// src/__tests__/navigation-test.tsx
import { userEvent } from "@testing-library/react-native";
import { useLocalSearchParams } from "expo-router";
import { renderRouter, screen } from "expo-router/testing-library";
import { Text } from "react-native";
import { BookLink } from "@/components/BookLink";
import { sampleBooks } from "@/lib/types";

function BookStub() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <Text>Book {id}</Text>;
}

test("opens a book from the catalog", async () => {
  const user = userEvent.setup();
  await renderRouter({
    index: () => <BookLink book={sampleBooks[2]} />,
    "books/[id]": BookStub,
  });

  await user.press(screen.getByText("Moby-Dick"));

  expect(screen).toHavePathname("/books/3");
});

test("a deep link opens the right book", async () => {
  await renderRouter({ index: () => null, "books/[id]": BookStub }, { initialUrl: "/books/3" });
  expect(screen.getByText("Book 3")).toBeOnTheScreen();
});`}
        />
        <Callout variant="warn">
          Don’t put tests in <code>src/app</code>, or the router will treat them
          as screens. Use <code>src/__tests__</code>.
        </Callout>
        <Callout>
          Pass <code>&quot;src/app&quot;</code> instead of an object to load
          your real routes. That’s the best way to check{' '}
          <code>Stack.Protected</code>: start at <code>/loans</code> without a
          session, and expect to land on <code>/sign-in</code>.
        </Callout>
      </Topic>

      <Topic id="e2e-testing" no="39" title="End-to-End with Maestro">
        <Tags level="Intermediate" />
        <p>
          Jest can’t tell you that the native build starts, the camera
          permission text is there or the keyboard covers a button.{' '}
          <strong>Maestro</strong> can: it installs nothing in your app and
          drives a real emulator from a YAML file.
        </p>
        <Bash
          code={`# .maestro/borrow.yaml
appId: com.maplestreet.library
---
- launchApp:
    clearState: true
- tapOn: "Email"
- inputText: "ada@example.com"
- tapOn: "Password"
- inputText: "correct-horse"
- tapOn: "Sign in"
- tapOn: "Moby-Dick"
- tapOn: "Borrow for 14 days"
- assertVisible: "On loan"`}
        />
        <Bash code={`maestro test .maestro/borrow.yaml`} />
        <p>
          It finds elements by the text or label on the screen and waits by
          itself, so there are no <code>sleep</code> calls. When text isn’t
          unique, give the element a <code>testID</code> and use{' '}
          <code>tapOn: {'{ id: "borrow-button" }'}</code>.
        </p>
        <RefTable
          headers={['Level', 'How many', 'What to cover']}
          rows={[
            [
              'Functions and components (Jest)',
              'Most of them',
              'Rules, states, error messages',
            ],
            [
              'Navigation (Jest)',
              'Some',
              'Protected screens, deep links, important paths',
            ],
            [
              'End-to-end (Maestro)',
              'A handful',
              'Sign in, borrow, return — what must never break',
            ],
          ]}
        />
        <Callout>
          Run these against a test server with known data. If the tests borrow
          the only copy of Moby-Dick on a shared server, the second run fails.
        </Callout>
      </Topic>

      <ModuleTitle>Part 8 — Shipping</ModuleTitle>

      <Topic id="dev-builds" no="40" title="Development Builds & Prebuild">
        <Tags level="Intermediate" />
        <p>
          An app has two parts. The <strong>native part</strong> is compiled
          code, permissions and the icon, and it changes rarely. The{' '}
          <strong>JavaScript part</strong> changes all day. A development build
          is your native part with a launcher that loads JavaScript from your
          computer.
        </p>
        <Bash
          code={`npx expo install expo-dev-client

# build on your computer (Android Studio needed, or Xcode on a Mac)
npx expo run:android
npx expo run:ios

# …or in the cloud, which also builds for iOS from Windows and Linux
eas build --profile development --platform ios

# from then on
npx expo start`}
        />
        <RefTable
          headers={['You changed…', 'You need']}
          rows={[
            [
              'A component, a style, a JavaScript package',
              'Nothing; it reloads',
            ],
            ['A package with native code', 'A new build'],
            ['Permissions, icon, plugins or scheme in app.json', 'A new build'],
            ['The Expo SDK version', 'A new build'],
          ]}
        />
        <h4>Where the native folders come from</h4>
        <p>
          <code>npx expo prebuild</code> creates <code>android/</code> and{' '}
          <code>ios/</code> from your app config. Expo calls this{' '}
          <strong>Continuous Native Generation</strong>. Treat the folders like
          build output: ignore them in git, and recreate them when needed.
          Upgrading then means creating them again, rather than merging changes
          into Xcode files.
        </p>
        <Callout variant="warn">
          <strong>Don’t edit those folders by hand,</strong> because the next
          prebuild throws your changes away. Put native settings in a{' '}
          <strong>config plugin</strong> instead: a function that makes the
          change each time the folders are created.
        </Callout>
        <Tsx
          code={`// plugins/with-large-heap.ts
import { AndroidConfig, withAndroidManifest, type ConfigPlugin } from "expo/config-plugins";

const withLargeHeap: ConfigPlugin = (config) =>
  withAndroidManifest(config, (c) => {
    const app = AndroidConfig.Manifest.getMainApplicationOrThrow(c.modResults);
    app.$["android:largeHeap"] = "true";
    return c;
  });

export default withLargeHeap;`}
        />
        <p>
          Look for an existing plugin first. Most libraries include one, and{' '}
          <code>expo-build-properties</code> covers common settings such as SDK
          versions.
        </p>
      </Topic>

      <Topic id="env-config" no="41" title="App Config & Environments">
        <Tags level="Intermediate" />
        <p>
          Variables that start with <code>EXPO_PUBLIC_</code> are copied into
          the JavaScript when it’s bundled:
        </p>
        <Bash
          code={`# .env                 defaults, committed
EXPO_PUBLIC_API_URL=https://staging-api.maplelibrary.example

# .env.local           your own machine, not committed
EXPO_PUBLIC_API_URL=http://192.168.1.20:5000`}
        />
        <Tsx
          code={`const url = process.env.EXPO_PUBLIC_API_URL;     // ✅ replaced when bundling
const name = "EXPO_PUBLIC_API_URL";
const broken = process.env[name];                // ❌ undefined: only the plain form works`}
        />
        <Callout variant="warn">
          <strong>There are no secrets in an app.</strong> Anyone can download
          it, unpack it and read every string. A key that must stay private,
          such as for payments or an AI service, belongs on your server, which
          the app then calls.
        </Callout>
        <h4>Test and live versions side by side</h4>
        <p>
          Replace <code>app.json</code> with a config that reads a variable. A
          different app id lets both be installed on the same phone:
        </p>
        <Tsx
          code={`// app.config.ts
import type { ExpoConfig } from "expo/config";

const isDev = process.env.APP_VARIANT === "development";

const config: ExpoConfig = {
  name: isDev ? "Maple (Dev)" : "Maple Library",
  slug: "maple-library",
  version: "1.0.0",
  scheme: isDev ? "library-dev" : "library",
  userInterfaceStyle: "automatic",
  ios: { bundleIdentifier: isDev ? "com.maplestreet.library.dev" : "com.maplestreet.library" },
  android: { package: isDev ? "com.maplestreet.library.dev" : "com.maplestreet.library" },
  plugins: ["expo-router", "expo-sqlite", "expo-secure-store"],
};

export default config;`}
        />
        <Callout>
          <strong>Choose the final id carefully.</strong> After the first store
          release it can never change; a new id is a new app.
        </Callout>
        <Callout variant="new">
          Only <code>.env</code>, <code>.env.local</code> and their{' '}
          <code>development</code> and <code>production</code> versions are
          loaded. A file such as <code>.env.staging</code> is ignored in SDK 58,
          so set staging values in the EAS build profile instead.
        </Callout>
      </Topic>

      <Topic id="native-modules" no="42" title="Writing a Native Module">
        <Tags level="Advanced" />
        <p>
          Sooner or later you may need a platform feature that no package
          offers. With the <strong>Expo Modules API</strong> you write a little
          Swift and Kotlin and call it like any other function. A local module
          lives inside your project:
        </p>
        <Bash
          code={`npx create-expo-module@latest --local

modules/device-power/
  expo-module.config.json
  index.ts
  ios/DevicePowerModule.swift
  android/…/DevicePowerModule.kt`}
        />
        <p>
          Ours tells whether battery saver is on, so the app can skip large
          downloads:
        </p>
        <Code
          html={highlightTs(
            `// ios/DevicePowerModule.swift
import ExpoModulesCore

public class DevicePowerModule: Module {
  public func definition() -> ModuleDefinition {
    Name("DevicePower")

    Function("isSaving") { () -> Bool in
      ProcessInfo.processInfo.isLowPowerModeEnabled
    }
  }
}`,
            ['Module', 'ModuleDefinition', 'Name', 'Function', 'Bool'],
          )}
        />
        <Code
          html={highlightTs(
            `// android/…/DevicePowerModule.kt
package expo.modules.devicepower

import android.content.Context
import android.os.PowerManager
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class DevicePowerModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("DevicePower")

    Function("isSaving") {
      val power = appContext.reactContext?.getSystemService(Context.POWER_SERVICE) as? PowerManager
      power?.isPowerSaveMode ?: false
    }
  }
}`,
            ['Module', 'ModuleDefinition', 'Name', 'Function', 'PowerManager'],
          )}
        />
        <Tsx
          code={`// modules/device-power/index.ts
import { requireNativeModule } from "expo";

const DevicePower = requireNativeModule<{ isSaving(): boolean }>("DevicePower");

export const isBatterySaverOn = () => DevicePower.isSaving();`}
        />
        <RefTable
          headers={['In the definition', 'Use it for']}
          rows={[
            [<code>Function</code>, 'A quick answer. JavaScript waits for it'],
            [
              <code>AsyncFunction</code>,
              'Anything slow. Returns a promise and runs off the JS thread',
            ],
            [<code>Events</code>, 'Telling JavaScript that something changed'],
            [<code>View</code>, 'A native view used as a React component'],
          ]}
        />
        <Callout>
          Native code needs a rebuild after each change, and doesn’t run in Expo
          Go. (Checking for battery saver is only an example:{' '}
          <code>expo-battery</code> already does it. Always search first.)
        </Callout>
      </Topic>

      <Topic id="eas-build-submit" no="43" title="Building & Submitting">
        <Tags level="Intermediate" />
        <p>
          Stores want a signed file: an <code>.aab</code> for Google Play and an{' '}
          <code>.ipa</code> for the App Store. <strong>EAS Build</strong> makes
          both in the cloud and can create and store the signing keys for you.
        </p>
        <Bash
          code={`npm install --global eas-cli
eas login
eas init                      # link the project to your Expo account
eas build:configure           # create eas.json`}
        />
        <Json
          code={`// eas.json
{
  "cli": { "appVersionSource": "remote" },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "env": { "APP_VARIANT": "development" }
    },
    "preview": {
      "distribution": "internal",
      "channel": "preview"
    },
    "production": {
      "autoIncrement": true,
      "channel": "production",
      "env": { "EXPO_PUBLIC_API_URL": "https://api.maplelibrary.example" }
    }
  }
}`}
        />
        <RefTable
          headers={['Profile', 'For', 'JavaScript comes from']}
          rows={[
            ['development', 'You and your team, every day', 'Your computer'],
            [
              'preview',
              'Testers, through a link',
              'Inside the build, like the real app',
            ],
            ['production', 'The stores', 'Inside the build'],
          ]}
        />
        <Bash
          code={`eas build --platform all --profile production
eas submit --platform ios --latest        # goes to TestFlight
eas submit --platform android --latest    # goes to the internal testing track`}
        />
        <h4>Before your first release</h4>
        <ul>
          <li>
            Accounts: Apple’s developer program is paid yearly, Google’s is paid
            once. Verification can take days, so start early.
          </li>
          <li>
            A privacy policy, screenshots, and answers about what data you
            collect.
          </li>
          <li>
            If people can create an account in the app, Apple also requires a
            way to delete it there.
          </li>
          <li>
            A test account for the reviewer. Without one, an app that needs a
            sign-in is rejected.
          </li>
          <li>
            Test the <em>preview</em> build on a real phone. Some problems, such
            as a missing production URL, only show up outside development.
          </li>
        </ul>
        <Callout variant="warn">
          Every upload needs a higher build number than the last.{' '}
          <code>autoIncrement</code> takes care of that. The version people see,
          such as 1.2.0, is still yours to change.
        </Callout>
      </Topic>

      <Topic id="eas-update" no="44" title="Over-the-Air Updates">
        <Tags level="Advanced" />
        <p>
          A store review can take a day. If the fix is only JavaScript, styles
          or images, <strong>EAS Update</strong> can deliver it directly: the
          app downloads the new bundle and uses it at the next start.
        </p>
        <Bash
          code={`eas update:configure

eas update --channel preview    --environment preview    --message "Fix due date"
# try it on the preview build, then:
eas update --channel production --environment production --message "Fix due date"`}
        />
        <h4>The runtime version keeps it safe</h4>
        <p>
          Suppose an update uses the camera, but the installed app was built
          without it. It would crash at once. The{' '}
          <strong>runtime version</strong> prevents that: an update only reaches
          builds with the same one. Let Expo calculate it from your native code:
        </p>
        <Json
          code={`// app.json
{ "expo": { "runtimeVersion": { "policy": "fingerprint" } } }`}
        />
        <p>
          Add a native package and the fingerprint changes, so older apps are
          left alone until people install the new version from the store.
        </p>
        <h4>When does the member get it?</h4>
        <p>
          By default the app checks when it starts, downloads quietly, and uses
          the update on the <em>following</em> start. To offer it sooner:
        </p>
        <Tsx
          code={`// src/components/UpdateBanner.tsx
import * as Updates from "expo-updates";
import { Button } from "@/components/Button";

export function UpdateBanner() {
  const { isUpdatePending } = Updates.useUpdates(); // downloaded and ready
  if (!isUpdatePending) return null;
  return <Button label="Update ready. Restart" onPress={() => void Updates.reloadAsync()} />;
}`}
        />
        <Callout variant="warn">
          <strong>Know the limits.</strong> Updates can’t change native code,
          permissions or the icon. The stores allow fixes and small
          improvements, but not turning your app into a different one without a
          review.
        </Callout>
        <Callout>
          Something wrong? <code>eas update:rollback</code> takes people back to
          the previous version. For risky changes, start with{' '}
          <code>--rollout-percentage=10</code> and watch your crash reports.
        </Callout>
      </Topic>

      <Topic id="ci-workflows" no="45" title="CI with EAS Workflows">
        <Tags level="Advanced" />
        <p>
          Automate in two steps. On every pull request, run the quick checks on
          any CI service, such as GitHub Actions:
        </p>
        <Bash
          code={`npx tsc --noEmit
npx expo lint
npx jest --ci
npx expo-doctor
npx expo export --platform android --platform ios   # does it still bundle?`}
        />
        <p>
          The last line is worth having. It catches a wrong import in a file
          that only one platform uses, without a full native build.
        </p>
        <p>
          For work that needs native builds and emulators, EAS Workflows runs on
          Expo’s machines. This one builds the app and runs the Maestro flow:
        </p>
        <Bash
          code={`# .eas/workflows/e2e-android.yml
name: E2E Android
on:
  pull_request:
    branches: ["main"]
jobs:
  build:
    type: build
    params:
      platform: android
      profile: e2e-test
  test:
    needs: [build]
    type: maestro
    params:
      build_id: \${{ needs.build.outputs.build_id }}
      flow_path: [".maestro/borrow.yaml"]`}
        />
        <Json
          code={`// eas.json, under "build"
"e2e-test": {
  "withoutCredentials": true,
  "ios": { "simulator": true },
  "android": { "buildType": "apk" }
}`}
        />
        <Bash
          code={`eas workflow:run .eas/workflows/e2e-android.yml    # try it without a pull request`}
        />
        <Callout>
          Native builds are slow and use up your build quota. Run them for pull
          requests to the main branch or once a night, not for each commit.
        </Callout>
        <Exercise
          id="ans-ci-workflows"
          prompt={
            <>
              Write a workflow that publishes an update to the preview channel
              each time something is merged to <code>main</code>.
            </>
          }
        >
          <Bash
            code={`# .eas/workflows/preview-update.yml
name: Preview update
on:
  push:
    branches: ["main"]
jobs:
  update:
    type: update
    environment: preview
    params:
      channel: preview`}
          />
        </Exercise>
      </Topic>

      <Topic id="pitfalls-upgrades" no="46" title="Pitfalls & Upgrades">
        <Tags level="Intermediate" badges={['Expo SDK 58']} />
        <RefTable
          headers={['Symptom', 'Likely cause', 'Fix']}
          rows={[
            [
              'Text strings must be rendered within a <Text>',
              <>
                A string, space or <code>0</code> directly in a View
              </>,
              <>
                Wrap it, or use <code>{'count > 0 &&'}</code>
              </>,
            ],
            [
              'Blank screen, no error',
              'A parent without a height',
              <>
                <code>flex: 1</code> up the tree (Topic 5)
              </>,
            ],
            [
              'Network request failed',
              <>
                <code>localhost</code> on a device
              </>,
              'Your computer’s network address (Topic 21)',
            ],
            [
              'Cannot find native module',
              'The build is older than the package',
              'Make a new development build',
            ],
            [
              'Works in development, crashes in the store version',
              'A missing variable or a font not in the build',
              'Test a preview build before each release',
            ],
            [
              'Invalid hook call',
              'Two copies of React',
              <>
                <code>npm ls react</code>, then keep a single version
              </>,
            ],
            [
              'Remote image doesn’t appear',
              'No size',
              <>
                Add a width and <code>aspectRatio</code>
              </>,
            ],
          ]}
        />
        <h4>Upgrading the SDK</h4>
        <p>
          Expo ships several SDKs a year. Go{' '}
          <strong>one version at a time</strong> and read its changelog; small
          steps are easy to debug.
        </p>
        <Bash
          code={`npx expo install expo@^58.0.0 --fix     # Expo, plus every package that belongs to it
npx expo-doctor@latest
npx expo prebuild --clean               # only if you have android/ and ios/ folders
# then make a new development build`}
        />
        <RefTable
          caption="Recent changes that break older code"
          headers={['Since', 'Change', 'What to do']}
          rows={[
            [
              'SDK 56',
              <>
                Expo Router no longer uses <code>@react-navigation/*</code>
              </>,
              <>
                Import from <code>expo-router</code>; there’s a codemod
              </>,
            ],
            [
              'SDK 58',
              <>
                <code>File.write()</code> is async
              </>,
              <>
                Await it, or use <code>writeSync()</code>
              </>,
            ],
            [
              'React Native 0.85',
              <>
                <code>StyleSheet.absoluteFillObject</code> removed
              </>,
              <code>StyleSheet.absoluteFill</code>,
            ],
            [
              'React Native 0.87',
              <>
                Importing from <code>react-native/Libraries/…</code> is a type
                error
              </>,
              <>
                Import from <code>react-native</code>
              </>,
            ],
            [
              'React Native 0.87',
              <>
                <code>InteractionManager</code> removed
              </>,
              <code>requestIdleCallback</code>,
            ],
          ]}
        />
        <Callout variant="new">
          <strong>Where to go next:</strong> build the smallest version of the
          library app that’s useful to <em>you</em> — a list of the books you
          own is enough. Put a preview build on your own phone and use it for a
          week. The things that annoy you are your next features, and you now
          know where each of them belongs.
        </Callout>
      </Topic>
    </>
  )
}
