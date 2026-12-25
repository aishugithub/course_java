const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MemberList-mGspUMm6.js","assets/index-CtHOPe_a.js","assets/index-Ds2urtpT.css","assets/programs-DUjQPbDE.js"])))=>i.map(i=>d[i]);
import{r as A,j as c,_ as Bt,u as Rt,T as ct}from"./index-CtHOPe_a.js";import{s as Dt,u as Nt}from"./programs-DUjQPbDE.js";const h={bg:"#F1EEE6",surface:"#FBF9F4",card:"#FFFFFF",deep:"#EDE8DC",border:"#E7E0D2",borderStrong:"#D6CCB8",text:"#16294A",slate:"#40506A",muted:"#7A879B",navy:"#16294A",amber:"#E7A13E",bronze:"#B08343",blue:"#2B5FB3",green:"#1F7A4D",red:"#B0322F",orange:"#B0651F",purple:"#6B4FA8",teal:"#0E7C86",yellow:"#9A6B00",codeBg:"#FFFDF8",gutter:"#F5F1E8",kw:"#7A3E9D",str:"#1F7A4D",num:"#B0651F",com:"#8A97AB",fn:"#2B5FB3",termBg:"#16294A",termText:"#E7EAF0",termErr:"#FFA195",termIn:"#F0B860"},Gn="'Space Grotesk', system-ui, sans-serif",pe="'Space Mono', ui-monospace, Consolas, monospace",Z="ui-monospace, 'Cascadia Code', Consolas, 'Space Mono', monospace",me=(e,t="18")=>e+t,$t="// ✎",Ae=/^(\s*)\/\/ ✎.*$/;function Mt(e,t){const n=new Set(t);return e.split(`
`).map((s,a)=>n.has(a+1)?`${s.match(/^ */)[0]}${$t} type line ${a+1} here`:s).join(`
`)}function Wt(e){var t;return(t=e.typeLines)!=null&&t.length&&e.show?Mt(e.show,e.typeLines):e.starter??""}const Pt={Object:`
    equals(Object) : boolean | is it equal to the other object? (same object, unless the class overrides it)
    toString() : String | the object as text; println uses it
    hashCode() : int | a number for the object, used by HashSet
    getClass() : Class | the class this object was made from
    protected clone() : Object | a copy of the object (the class must implement Cloneable)
  `,Class:`
    getName() : String | the full name of the class
    getSimpleName() : String | the class name without its package
    getSuperclass() : Class | the parent class
    static forName(String) : Class | finds a class by its name, written as text
    getDeclaredFields() : Field[] | every field written in this class, private ones too
    getDeclaredMethods() : Method[] | every method written in this class, private ones too
    getDeclaredConstructors() : Constructor[] | every constructor written in this class
    getMethods() : Method[] | the public methods, inherited ones too
    getDeclaredField(String) : Field | the field with this name
    getMethod(String, Class...) : Method | the public method with this name and these parameter types
    getDeclaredMethod(String, Class...) : Method | the method with this name, private too
    getDeclaredConstructor(Class...) : Constructor | the constructor with these parameter types
    isInstance(Object) : boolean | is the object of this class?
  `,"String extends Object, Comparable<String>":`
    length() : int | how many characters
    charAt(int) : char | the character at that index (the first is 0)
    equals(Object) : boolean | same text? (use this, not ==)
    equalsIgnoreCase(String) : boolean | same text, capital or small letters
    trim() : String | a copy without spaces at both ends
    indexOf(String) : int | where the text first appears, -1 if it does not
    indexOf(char) : int | where the character first appears, -1 if it does not
    lastIndexOf(String) : int | where the text last appears, -1 if it does not
    substring(int) : String | the part from that index to the end
    substring(int, int) : String | the part from the first index up to, not including, the second
    toUpperCase() : String | a copy in capital letters
    toLowerCase() : String | a copy in small letters
    contains(String) : boolean | is this text somewhere inside?
    startsWith(String) : boolean | does it begin with this text?
    endsWith(String) : boolean | does it end with this text?
    replace(String, String) : String | a copy with every first text changed to the second
    replace(char, char) : String | a copy with every first character changed to the second
    split(String) : String[] | cut into pieces wherever this separator appears
    isEmpty() : boolean | true when the length is 0
    isBlank() : boolean | true when it is empty or only spaces
    repeat(int) : String | the text repeated that many times
    concat(String) : String | this text followed by the other
    compareTo(String) : int | dictionary order: negative = before, 0 = same, positive = after
    toCharArray() : char[] | the characters as an array
    static valueOf(int) : String | a number turned into text
    static valueOf(double) : String | a decimal number turned into text
    static valueOf(char) : String | a character turned into text
    static valueOf(Object) : String | any object turned into text
    static format(String, Object...) : String | builds text from a pattern such as "%.2f"
    static join(String, String...) : String | joins texts with a separator between them
  `,"StringBuilder extends Object":`
    append(String) : StringBuilder | adds text at the end
    append(char) : StringBuilder | adds a character at the end
    append(int) : StringBuilder | adds a number at the end
    insert(int, String) : StringBuilder | puts text in at that index
    reverse() : StringBuilder | turns the text back to front
    length() : int | how many characters
    charAt(int) : char | the character at that index
    deleteCharAt(int) : StringBuilder | removes the character at that index
    toString() : String | the finished text as a String
    append(Object) : StringBuilder | adds anything at the end, as text
    setCharAt(int, char) : void | replaces the character at that index
    indexOf(String) : int | where this text starts, -1 if it is not there
    setLength(int) : void | cuts the text to this length; 0 empties it
  `,"Math extends Object":`
    static max(int, int) : int | the larger of two whole numbers
    static max(double, double) : double | the larger of two decimal numbers
    static min(int, int) : int | the smaller of two whole numbers
    static min(double, double) : double | the smaller of two decimal numbers
    static abs(int) : int | the number without its minus sign
    static floorMod(int, int) : int | the remainder, never negative when you divide by a positive number
    static abs(double) : double | the decimal number without its minus sign
    static pow(double, double) : double | the first number to the power of the second
    static toRadians(double) : double | degrees turned into radians
    static sin(double) : double | the up-or-down part of a direction (angle in radians)
    static cos(double) : double | the sideways part of a direction (angle in radians)
    static sqrt(double) : double | square root
    static cbrt(double) : double | cube root
    static round(double) : long | the nearest whole number
    static ceil(double) : double | rounds up to a whole number
    static floor(double) : double | rounds down to a whole number
    static random() : double | a random number from 0.0 up to, not including, 1.0
    static hypot(double, double) : double | the longest side of a right triangle
    static PI : double | 3.14159...
    static E : double | 2.71828...
  `,"System extends Object":`
    static out : PrintStream | the screen: System.out.println(...)
    static in : InputStream | the keyboard: new Scanner(System.in)
    static err : PrintStream | the screen, for error messages
    static currentTimeMillis() : long | the time now, in milliseconds
    static nanoTime() : long | a very fine clock, to time a program
    static identityHashCode(Object) : int | the number Object's own hashCode() would give
    static exit(int) : void | stops the program (0 = all went well)
  `,"PrintStream extends Object":`
    println(String) : void | prints the text, then goes to a new line
    println(int) : void | prints a whole number, then goes to a new line
    println(double) : void | prints a decimal number, then goes to a new line
    println(Object) : void | prints the object's toString(), then goes to a new line
    println() : void | only goes to a new line
    print(String) : void | prints and stays on the same line
    print(int) : void | prints a whole number and stays on the same line
    printf(String, Object...) : PrintStream | prints with a pattern such as "%.2f"
  `,"InputStream extends Object":`
    read() : int | reads one byte, -1 at the end
    close() : void | closes it when you have finished
  `,"Number extends Object":`
    intValue() : int | the value as an int (a decimal part is cut off)
    longValue() : long | the value as a long (a decimal part is cut off)
    doubleValue() : double | the value as a double
  `,"Integer extends Number, Comparable<Integer>":`
    static parseInt(String) : int | text to int: "42" becomes 42
    static valueOf(int) : Integer | an int put in an Integer object
    static valueOf(String) : Integer | text to an Integer object
    static MAX_VALUE : int | the largest int, 2147483647
    static MIN_VALUE : int | the smallest int, -2147483648
    static toString(int) : String | a number turned into text
    static max(int, int) : int | the larger of two
    static min(int, int) : int | the smaller of two
    static sum(int, int) : int | the two added
    static compare(int, int) : int | negative = first is smaller, 0 = same, positive = larger
    static toBinaryString(int) : String | the number in binary, as text
    intValue() : int | the int inside the object
    equals(Object) : boolean | same value? (use this, not ==)
    compareTo(Integer) : int | negative = smaller, 0 = same, positive = larger
  `,"Long extends Number, Comparable<Long>":`
    static parseLong(String) : long | text to long
    static valueOf(long) : Long | a long put in a Long object
    static MAX_VALUE : long | the largest long
    static MIN_VALUE : long | the smallest long
    longValue() : long | the long inside the object
    equals(Object) : boolean | same value? (use this, not ==)
    compareTo(Long) : int | negative = smaller, 0 = same, positive = larger
  `,"Double extends Number, Comparable<Double>":`
    static parseDouble(String) : double | text to double: "12.5" becomes 12.5
    static valueOf(double) : Double | a double put in a Double object
    static valueOf(String) : Double | text to a Double object
    static MAX_VALUE : double | the largest double
    static MIN_VALUE : double | the smallest double above 0 (not a negative number)
    static compare(double, double) : int | negative = first is smaller, 0 = same, positive = larger
    static isNaN(double) : boolean | is it "not a number", such as 0.0 / 0?
    doubleValue() : double | the double inside the object
    equals(Object) : boolean | same value? (use this, not ==)
    compareTo(Double) : int | negative = smaller, 0 = same, positive = larger
  `,"Character extends Object, Comparable<Character>":`
    static isDigit(char) : boolean | is it 0 to 9?
    static isLetter(char) : boolean | is it a letter?
    static isLetterOrDigit(char) : boolean | is it a letter or a digit?
    static isUpperCase(char) : boolean | is it a capital letter?
    static isLowerCase(char) : boolean | is it a small letter?
    static isWhitespace(char) : boolean | is it a space, a tab or a new line?
    static toUpperCase(char) : char | the capital letter
    static toLowerCase(char) : char | the small letter
    static getNumericValue(char) : int | the digit as a number: '7' becomes 7
    static valueOf(char) : Character | a char put in a Character object
    charValue() : char | the char inside the object
    equals(Object) : boolean | same character? (use this, not ==)
    compareTo(Character) : int | negative = before, 0 = same, positive = after
  `,"Boolean extends Object, Comparable<Boolean>":`
    static parseBoolean(String) : boolean | true only for the text "true" (capitals do not matter)
    static valueOf(boolean) : Boolean | a boolean put in a Boolean object
    static TRUE : Boolean | the object for true
    static FALSE : Boolean | the object for false
    booleanValue() : boolean | the boolean inside the object
    equals(Object) : boolean | same value?
  `,"Comparable<T>":`
    compareTo(T) : int | negative = smaller, 0 = same, positive = larger
  `,"Iterable<T>":`
    iterator() : Iterator<T> | walks from the first item to the last
    forEach(Consumer) : void | does something with every item
  `,"Iterator<E>":`
    hasNext() : boolean | is there another item?
    next() : E | moves on and gives the next item
    remove() : void | takes out the item that next() gave last
  `,Runnable:`
    run() : void | the job the thread will do
  `,Cloneable:"",AutoCloseable:`
    close() : void | closes it when you have finished
  `,"Thread extends Object, Runnable":`
    start() : void | starts a new thread, which calls run()
    run() : void | the job itself (calling it directly starts no new thread)
    join() : void | wait here until that thread has ended
    join(long) : void | wait for it, at most this many milliseconds
    getName() : String | the thread's name
    setName(String) : void | gives the thread a name
    getPriority() : int | its priority, 1 to 10
    setPriority(int) : void | a hint to the scheduler, 1 to 10
    getState() : Thread.State | NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING or TERMINATED
    isAlive() : boolean | started and not ended yet?
    interrupt() : void | asks the thread to stop waiting or sleeping
    isInterrupted() : boolean | has someone asked it to stop?
    setDaemon(boolean) : void | true = a helper thread that does not keep the program running
    static sleep(long) : void | this thread pauses for that many milliseconds
    static currentThread() : Thread | the thread running this line
    static yield() : void | lets other threads have a turn
    static MAX_PRIORITY : int | 10
    static NORM_PRIORITY : int | 5
    static MIN_PRIORITY : int | 1
  `,"State extends Object":`
    name() : String | the state's name
    static NEW : Thread.State | made, not started yet
    static RUNNABLE : Thread.State | running, or ready to run
    static BLOCKED : Thread.State | waiting for a lock
    static WAITING : Thread.State | waiting for another thread, no time limit
    static TIMED_WAITING : Thread.State | waiting with a time limit, such as sleep
    static TERMINATED : Thread.State | run() has ended
  `,"Throwable extends Object":`
    getMessage() : String | the message that says what went wrong
    printStackTrace() : void | prints the error and the lines that led to it
    getCause() : Throwable | the exception behind this one, or null
    toString() : String | the exception's class name and its message
  `,"Exception extends Throwable":"","RuntimeException extends Exception":"","Error extends Throwable":"","ArithmeticException extends RuntimeException":"","NullPointerException extends RuntimeException":"","ClassCastException extends RuntimeException":"","IllegalArgumentException extends RuntimeException":"","IllegalStateException extends RuntimeException":"","NumberFormatException extends IllegalArgumentException":"","IndexOutOfBoundsException extends RuntimeException":"","ArrayIndexOutOfBoundsException extends IndexOutOfBoundsException":"","StringIndexOutOfBoundsException extends IndexOutOfBoundsException":"","NegativeArraySizeException extends RuntimeException":"","NoSuchElementException extends RuntimeException":"","InputMismatchException extends NoSuchElementException":"","InterruptedException extends Exception":"","CloneNotSupportedException extends Exception":"","ClassNotFoundException extends Exception":"","IOException extends Exception":"","FileNotFoundException extends IOException":"","EOFException extends IOException":"","NotSerializableException extends IOException":"","IllegalAccessException extends Exception":"","NoSuchMethodException extends Exception":"","NoSuchFieldException extends Exception":"","InvocationTargetException extends Exception":"","Scanner extends Object, AutoCloseable":`
    nextInt() : int | reads a whole number
    nextDouble() : double | reads a decimal number
    next() : String | reads one word
    nextLine() : String | reads the whole line, spaces too
    nextLong() : long | reads a very large whole number
    nextBoolean() : boolean | reads true or false
    hasNext() : boolean | is there another word to read?
    hasNextInt() : boolean | is the next word a whole number?
    hasNextDouble() : boolean | is the next word a number?
    hasNextLine() : boolean | is there another line to read?
    close() : void | closes the Scanner when you have finished
  `,"Arrays extends Object":`
    static toString(int[]) : String | the array as text: [5, 2, 9] (works for every type of array)
    static sort(int[]) : void | puts the array in order, smallest first (works for other types too)
    static fill(int[], int) : void | puts the same value in every box
    static copyOf(int[], int) : int[] | a copy of the array with the length you ask for
    static equals(int[], int[]) : boolean | same length and same values?
    static deepToString(Object[]) : String | a 2-D array as text
    static binarySearch(int[], int) : int | finds a value fast (the array must be sorted first)
    static asList(Object...) : List | the items as a list of fixed size
    static stream(Object[]) : Stream | a stream of the items
  `,"Collection<E> extends Iterable<E>":`
    size() : int | how many items are in it
    isEmpty() : boolean | true when there are no items
    contains(Object) : boolean | is this item in it?
    add(E) : boolean | puts an item in
    clear() : void | removes every item
    addAll(Collection) : boolean | adds every item of the other collection
    removeAll(Collection) : boolean | removes every item that is in the other collection
    retainAll(Collection) : boolean | keeps only the items that are in the other collection too
    containsAll(Collection) : boolean | is every item of the other collection in it?
    removeIf(Predicate) : boolean | removes every item that passes the test
    stream() : Stream<E> | a stream of the items, for filter, map and sorted
  `,"List<E> extends Collection<E>":`
    add(E) : boolean | adds an item at the end
    add(int, E) : void | puts an item in at that index; the rest move up
    get(int) : E | the item at that index (the first is 0)
    set(int, E) : E | replaces the item at that index
    size() : int | how many items are in the list
    remove(int) : E | takes out the item at that index; the rest move down
    remove(Object) : boolean | takes out the first item equal to this one
    contains(Object) : boolean | is this item in the list?
    indexOf(Object) : int | the index of the item, -1 if it is not there
    isEmpty() : boolean | true when there are no items
    clear() : void | removes every item
    static of(E...) : List<E> | a fixed list of these items
    lastIndexOf(Object) : int | the last index of this item, -1 if it is not there
    subList(int, int) : List<E> | the part from the first index up to, not including, the second
    sort(Comparator) : void | puts the list in the order the Comparator says; null = natural order
    replaceAll(UnaryOperator) : void | changes every item with the rule
    static of(E...) : List<E> | a ready list that can never be changed
  `,"ArrayList<E> extends Object, List<E>":`
    toString() : String | the list as text: [5, 2, 9]
  `,"Queue<E> extends Collection<E>":`
    offer(E) : boolean | joins the queue
    poll() : E | takes out the one in front; null if the queue is empty
    peek() : E | looks at the one in front without taking it out; null if empty
    remove() : E | takes out the one in front; an exception if the queue is empty
  `,"Deque<E> extends Queue<E>":`
    push(E) : void | puts it on top of the stack (at the front)
    pop() : E | takes the top one off; an exception if there is none
    addFirst(E) : void | adds at the front
    addLast(E) : void | adds at the back
    peekFirst() : E | looks at the front one; null if empty
    peekLast() : E | looks at the back one; null if empty
    pollFirst() : E | takes out the front one; null if empty
    pollLast() : E | takes out the back one; null if empty
  `,"ArrayDeque<E> extends Object, Deque<E>":"","LinkedList<E> extends Object, List<E>, Deque<E>":`
    getFirst() : E | the first item
    getLast() : E | the last item
    removeFirst() : E | takes out the first item
    removeLast() : E | takes out the last item
  `,"PriorityQueue<E> extends Object, Queue<E>":"","Set<E> extends Collection<E>":`
    add(E) : boolean | puts the item in; false if an equal one is already there
    contains(Object) : boolean | is an equal item in the set?
    size() : int | how many different items
    remove(Object) : boolean | takes the item out
    isEmpty() : boolean | true when there are no items
    clear() : void | removes every item
    static of(E...) : Set<E> | a ready set that can never be changed
  `,"HashSet<E> extends Object, Set<E>":`
    toString() : String | the set as text (in no fixed order)
  `,"LinkedHashSet<E> extends HashSet<E>":"","TreeSet<E> extends Object, Set<E>":`
    first() : E | the smallest item
    last() : E | the largest item
    higher(E) : E | the next larger item, null if there is none
    lower(E) : E | the next smaller item, null if there is none
    ceiling(E) : E | this item, or the next larger one
    floor(E) : E | this item, or the next smaller one
    headSet(E) : Set<E> | every item smaller than this one
    tailSet(E) : Set<E> | this item and every larger one
    descendingSet() : Set<E> | the items from largest to smallest
    toString() : String | the set as text, in order
  `,"Collections extends Object":`
    static sort(List) : void | puts the list in order, smallest first
    static max(Collection) : Object | the largest item
    static min(Collection) : Object | the smallest item
    static reverse(List) : void | turns the list back to front
    static swap(List, int, int) : void | swaps the items at two indexes
    static shuffle(List) : void | mixes the list in random order
    static frequency(Collection, Object) : int | how many times this item is in it
    static binarySearch(List, Object) : int | finds an item fast (the list must be sorted first)
    static reverseOrder() : Comparator | the natural order turned round: largest first
    static addAll(Collection, Object...) : boolean | adds all these items
    static unmodifiableList(List) : List | a view of the list that cannot be changed
  `,"Random extends Object":`
    nextInt(int) : int | a random whole number from 0 up to, not including, this one
    nextDouble() : double | a random number from 0.0 up to, not including, 1.0
    nextBoolean() : boolean | true or false at random
  `,"BigDecimal extends Number, Comparable<BigDecimal>":`
    add(BigDecimal) : BigDecimal | adds exactly
    subtract(BigDecimal) : BigDecimal | subtracts exactly
    multiply(BigDecimal) : BigDecimal | multiplies exactly
    divide(BigDecimal, int, RoundingMode) : BigDecimal | divides, keeping this many decimal places
    divide(BigDecimal) : BigDecimal | divides exactly; an error if the decimals never end (10 / 3)
    setScale(int, RoundingMode) : BigDecimal | rounds to this many decimal places
    compareTo(BigDecimal) : int | negative = smaller, 0 = same value, positive = larger
    scale() : int | how many digits are after the decimal point
    movePointRight(int) : BigDecimal | moves the decimal point right: 3.125 by 3 is 3125
    movePointLeft(int) : BigDecimal | moves the decimal point left: 3125 by 3 is 3.125
    negate() : BigDecimal | the same number with the opposite sign
    abs() : BigDecimal | the number without its minus sign
    signum() : int | -1 if negative, 0 if zero, 1 if positive
    pow(int) : BigDecimal | multiplied by itself that many times, exactly
    max(BigDecimal) : BigDecimal | the larger of the two
    min(BigDecimal) : BigDecimal | the smaller of the two
    remainder(BigDecimal) : BigDecimal | what is left after dividing
    stripTrailingZeros() : BigDecimal | the same value without zeros at the end: 2.50 is 2.5
    intValue() : int | the value as an int (the decimal part is cut off)
    longValue() : long | the value as a long (the decimal part is cut off)
    longValueExact() : long | the value as a long; an error if it does not fit exactly
    doubleValue() : double | the value as a double (it may no longer be exact)
    toBigInteger() : BigInteger | the whole part as a BigInteger
    toPlainString() : String | the number as text, never like 1E+3
    toString() : String | the number as text
    equals(Object) : boolean | same value AND same scale: 2.0 and 2.00 are not equal
    static valueOf(double) : BigDecimal | makes one from a double, as it is printed
    static valueOf(long) : BigDecimal | makes one from a whole number
    static ZERO : BigDecimal | the value 0
    static ONE : BigDecimal | the value 1
    static TEN : BigDecimal | the value 10
  `,"BigInteger extends Number, Comparable<BigInteger>":`
    add(BigInteger) : BigInteger | adds, however large the number
    subtract(BigInteger) : BigInteger | subtracts
    multiply(BigInteger) : BigInteger | multiplies, however large the number
    divide(BigInteger) : BigInteger | divides and drops the remainder
    mod(BigInteger) : BigInteger | what is left after dividing (never negative)
    remainder(BigInteger) : BigInteger | what is left after dividing
    pow(int) : BigInteger | multiplied by itself that many times
    gcd(BigInteger) : BigInteger | the greatest common divisor of the two
    compareTo(BigInteger) : int | negative = smaller, 0 = same, positive = larger
    negate() : BigInteger | the same number with the opposite sign
    abs() : BigInteger | the number without its minus sign
    signum() : int | -1 if negative, 0 if zero, 1 if positive
    max(BigInteger) : BigInteger | the larger of the two
    min(BigInteger) : BigInteger | the smaller of the two
    intValue() : int | the value as an int (wrong if it is too large)
    longValue() : long | the value as a long (wrong if it is too large)
    longValueExact() : long | the value as a long; an error if it is too large
    toString() : String | the number as text
    equals(Object) : boolean | same value?
    static valueOf(long) : BigInteger | makes one from a whole number
    static ZERO : BigInteger | the value 0
    static ONE : BigInteger | the value 1
    static TWO : BigInteger | the value 2
    static TEN : BigInteger | the value 10
  `,"RoundingMode extends Object":`
    static HALF_UP : RoundingMode | the nearest; exactly half goes up: 2.345 to 2.35
    static HALF_DOWN : RoundingMode | the nearest; exactly half goes down: 2.345 to 2.34
    static HALF_EVEN : RoundingMode | the nearest; exactly half goes to the even digit
    static DOWN : RoundingMode | just cuts the extra digits off
    static UP : RoundingMode | always away from zero
    static FLOOR : RoundingMode | always to the smaller number
    static CEILING : RoundingMode | always to the larger number
  `,"Map<K, V>":`
    put(K, V) : V | stores the value under that key (an old value is replaced)
    get(Object) : V | the value under that key, null if there is none
    getOrDefault(Object, V) : V | the value under that key, or the second one if there is none
    containsKey(Object) : boolean | is there such a key?
    remove(Object) : V | takes the key and its value out
    size() : int | how many pairs
    isEmpty() : boolean | no pairs at all?
    keySet() : Set<K> | all the keys, for a for-each loop
    values() : Collection<V> | all the values
    entrySet() : Set<Entry<K, V>> | all the pairs, for a for-each loop
    containsValue(Object) : boolean | is this value in it? (looks at every pair)
    putIfAbsent(K, V) : V | stores the value only if the key is new
    merge(K, V, BiFunction) : V | stores the value, or joins it to the old one with the rule
    forEach(BiConsumer) : void | does something with every key and value
    clear() : void | removes every pair
    static of(K, V) : Map<K, V> | a ready map that can never be changed
    static Entry : Entry | one pair: a key with its value
  `,"Entry<K, V>":`
    getKey() : K | the key of this pair
    getValue() : V | the value of this pair
    setValue(V) : V | changes the value of this pair in the map
  `,"HashMap<K, V> extends Object, Map<K, V>":"","LinkedHashMap<K, V> extends HashMap<K, V>":"","TreeMap<K, V> extends Object, Map<K, V>":`
    firstKey() : K | the smallest key
    lastKey() : K | the largest key
    floorKey(K) : K | this key, or the next smaller one
    ceilingKey(K) : K | this key, or the next larger one
  `,"Comparator<T>":`
    compare(T, T) : int | less than 0: the first comes first; more than 0: the second
    reversed() : Comparator<T> | the same order turned round
    thenComparing(Function) : Comparator<T> | what decides when the first rule says equal
    static comparing(Function) : Comparator | orders by the value this function gives
    static comparingInt(ToIntFunction) : Comparator | orders by the int this function gives
    static reverseOrder() : Comparator | largest first
    static naturalOrder() : Comparator | smallest first
  `,"Predicate<T>":`
    test(T) : boolean | does it pass?
    and(Predicate) : Predicate<T> | passes only if both tests pass
    or(Predicate) : Predicate<T> | passes if at least one test passes
    negate() : Predicate<T> | the opposite test
  `,"Function<T, R>":`
    apply(T) : R | gives the changed value
    andThen(Function) : Function<T, Object> | first this one, then the other
  `,"BiFunction<T, U, R>":`
    apply(T, U) : R | gives the result for the two values
  `,"UnaryOperator<T> extends Function<T, T>":"","BinaryOperator<T> extends BiFunction<T, T, T>":"","ToIntFunction<T>":`
    applyAsInt(T) : int | gives the int for this value
  `,"Consumer<T>":`
    accept(T) : void | does its work with this value
  `,"BiConsumer<T, U>":`
    accept(T, U) : void | does its work with these two values
  `,"Supplier<T>":`
    get() : T | gives a value
  `,"Stream<T>":`
    filter(Predicate) : Stream<T> | lets only the items through that pass the test
    map(Function) : Stream | changes every item
    sorted() : Stream<T> | in order, smallest first
    sorted(Comparator) : Stream<T> | in the order the Comparator says
    distinct() : Stream<T> | each different item once
    limit(long) : Stream<T> | only the first few
    skip(long) : Stream<T> | leaves out the first few
    takeWhile(Predicate) : Stream<T> | goes on until one item fails the test
    peek(Consumer) : Stream<T> | looks at each item on its way
    mapToInt(ToIntFunction) : IntStream | changes every item into an int
    forEach(Consumer) : void | does something with every item, and ends the stream
    toList() : List<T> | the items as a list that cannot be changed
    collect(Collector) : Object | gathers the items as the Collector says
    count() : long | how many items came through
    reduce(T, BinaryOperator) : T | joins all items into one, two at a time
    max(Comparator) : Optional<T> | the largest item, if there is one
    min(Comparator) : Optional<T> | the smallest item, if there is one
    findFirst() : Optional<T> | the first item, if there is one
    anyMatch(Predicate) : boolean | does at least one item pass?
    allMatch(Predicate) : boolean | do all items pass?
    noneMatch(Predicate) : boolean | does no item pass?
    static of(T...) : Stream<T> | a stream of these items
    static iterate(T, UnaryOperator) : Stream<T> | an endless stream: start, then the rule again and again
  `,IntStream:`
    sum() : int | all of them added up
    average() : OptionalDouble | the average, if there is at least one
    max() : OptionalInt | the largest, if there is one
    min() : OptionalInt | the smallest, if there is one
    count() : long | how many
    map(IntUnaryOperator) : IntStream | changes every number
    filter(IntPredicate) : IntStream | lets only the numbers through that pass the test
    forEach(IntConsumer) : void | does something with every number
    static range(int, int) : IntStream | from the first up to, not including, the second
    static rangeClosed(int, int) : IntStream | from the first up to and including the second
  `,"Collectors extends Object":`
    static toList() : Collector | gathers the items in a list
    static toSet() : Collector | gathers the items in a set
    static joining(String) : Collector | joins texts with this between them
    static groupingBy(Function) : Collector | a map: each group with the list of its items
    static groupingBy(Function, Collector) : Collector | a map: each group with what the second Collector makes of it
    static groupingBy(Function, Supplier, Collector) : Collector | the same, in the kind of map you choose
    static counting() : Collector | how many items
    static summingInt(ToIntFunction) : Collector | adds up one int of every item
    static averagingInt(ToIntFunction) : Collector | the average of one int of every item
  `,Collector:"","Optional<T> extends Object":`
    isPresent() : boolean | is there a value in the box?
    isEmpty() : boolean | is the box empty?
    get() : T | the value; an exception if the box is empty
    orElse(T) : T | the value, or this one if the box is empty
    map(Function) : Optional | changes the value, if there is one
    ifPresent(Consumer) : void | does something with the value, if there is one
  `,"OptionalDouble extends Object":`
    isPresent() : boolean | is there a value in the box?
    getAsDouble() : double | the value; an exception if the box is empty
    orElse(double) : double | the value, or this one if the box is empty
  `,"OptionalInt extends Object":`
    isPresent() : boolean | is there a value in the box?
    getAsInt() : int | the value; an exception if the box is empty
    orElse(int) : int | the value, or this one if the box is empty
  `,"LocalDate extends Object, Comparable<LocalDate>":`
    static of(int, int, int) : LocalDate | the date with this year, month and day
    static parse(String) : LocalDate | reads a date written like 2026-01-15
    static now() : LocalDate | today
    plusDays(long) : LocalDate | a new date, so many days later
    plusWeeks(long) : LocalDate | a new date, so many weeks later
    plusMonths(long) : LocalDate | a new date, so many months later
    plusYears(long) : LocalDate | a new date, so many years later
    minusDays(long) : LocalDate | a new date, so many days earlier
    getDayOfWeek() : DayOfWeek | MONDAY, TUESDAY and so on
    getDayOfMonth() : int | the day, 1 to 31
    getMonth() : Month | JANUARY, FEBRUARY and so on
    getMonthValue() : int | the month as a number, 1 to 12
    getYear() : int | the year
    lengthOfMonth() : int | how many days this month has
    isLeapYear() : boolean | does this year have a 29 February?
    isBefore(LocalDate) : boolean | is it earlier than the other date?
    isAfter(LocalDate) : boolean | is it later than the other date?
    format(DateTimeFormatter) : String | the date as text, in your pattern
  `,"DayOfWeek extends Object, Comparable<DayOfWeek>":`
    static SATURDAY : DayOfWeek | Saturday
    static SUNDAY : DayOfWeek | Sunday
    static MONDAY : DayOfWeek | Monday
    getValue() : int | 1 for Monday up to 7 for Sunday
  `,"Month extends Object, Comparable<Month>":`
    getValue() : int | 1 for January up to 12 for December
  `,"Period extends Object":`
    static between(LocalDate, LocalDate) : Period | the time between two dates in years, months and days
    getYears() : int | the full years
    getMonths() : int | the months left over
    getDays() : int | the days left over
  `,"ChronoUnit extends Object":`
    static DAYS : ChronoUnit | counts in days
    static WEEKS : ChronoUnit | counts in weeks
    between(LocalDate, LocalDate) : long | how many full units from the first date to the second
  `,"DateTimeFormatter extends Object":`
    static ofPattern(String) : DateTimeFormatter | a format such as dd/MM/yyyy
  `,"AtomicInteger extends Number":`
    get() : int | the value now
    set(int) : void | stores a new value
    incrementAndGet() : int | adds 1 and gives the new value, safely between threads
    getAndIncrement() : int | adds 1 and gives the old value, safely between threads
    addAndGet(int) : int | adds that many and gives the new value
    compareAndSet(int, int) : boolean | if it is the first value, makes it the second
  `,"Callable<V>":`
    call() : V | the job; gives back an answer
  `,"Future<V>":`
    get() : V | waits until the job has finished, then gives its answer
    isDone() : boolean | is the answer ready?
  `,"Executors extends Object":`
    static newFixedThreadPool(int) : ExecutorService | a team of that many threads
  `,ExecutorService:`
    submit(Callable<V>) : Future<V> | hands in a job, gives a receipt for its answer
    shutdown() : void | no more jobs; the threads end when the work is done
  `,"ReentrantLock extends Object":`
    lock() : void | takes the lock; waits if another thread has it
    unlock() : void | gives the lock back (write it in finally)
    tryLock() : boolean | takes the lock only if it is free now; false if it is not
    tryLock(long, TimeUnit) : boolean | waits for the lock at most this long
    isLocked() : boolean | does any thread hold it?
    isHeldByCurrentThread() : boolean | does this thread hold it?
    getHoldCount() : int | how many times this thread has taken it
  `,"TimeUnit extends Object":`
    static MILLISECONDS : TimeUnit | thousandths of a second
    static SECONDS : TimeUnit | seconds
    static MINUTES : TimeUnit | minutes
    sleep(long) : void | this thread pauses for that long
  `,"File extends Object, Comparable<File>":`
    exists() : boolean | is there a file or folder with this name?
    length() : long | the size in bytes, 0 if it is not there
    getName() : String | the name, without the folders before it
    getAbsolutePath() : String | the full path from the top folder
    isFile() : boolean | is it a file?
    isDirectory() : boolean | is it a folder?
    createNewFile() : boolean | makes an empty file; false if it was there already
    delete() : boolean | deletes it; false if it could not
    renameTo(File) : boolean | gives it a new name; false if it could not
    mkdir() : boolean | makes a folder with this name
    list() : String[] | the names of everything in this folder
    canRead() : boolean | may the program read it?
  `,"Writer extends Object, AutoCloseable":`
    write(String) : void | writes the text, with no new line after it
    write(int) : void | writes one character
    flush() : void | sends out what is still waiting to be written
    close() : void | writes what is waiting, then closes the file
  `,"FileWriter extends Writer":"","BufferedWriter extends Writer":`
    newLine() : void | starts a new line
  `,"PrintWriter extends Writer":`
    println(String) : void | writes the text and a new line, as System.out does
    println() : void | writes only a new line
    print(String) : void | writes the text and stays on the line
    printf(String, Object...) : PrintWriter | writes text with %d, %s and %.2f filled in
  `,"Reader extends Object, AutoCloseable":`
    read() : int | the next character as a number, -1 at the end
    close() : void | closes the file
  `,"FileReader extends Reader":"","BufferedReader extends Reader":`
    readLine() : String | the next line, null at the end of the file
  `,Serializable:"","OutputStream extends Object, AutoCloseable":`
    write(int) : void | writes one byte
    flush() : void | sends out what is still waiting to be written
    close() : void | closes it when you have finished
  `,"FileOutputStream extends OutputStream":"","FileInputStream extends InputStream":"","ByteArrayOutputStream extends OutputStream":`
    toByteArray() : byte[] | the bytes collected so far
    size() : int | how many bytes
  `,"ByteArrayInputStream extends InputStream":"","ObjectOutputStream extends OutputStream":`
    writeObject(Object) : void | saves a whole object (its class must be Serializable)
    writeInt(int) : void | saves an int
    writeDouble(double) : void | saves a double
  `,"ObjectInputStream extends InputStream":`
    readObject() : Object | reads an object back; cast it to its class
    readInt() : int | reads an int back
    readDouble() : double | reads a double back
  `,"Field extends Object":`
    getName() : String | the field's name
    getType() : Class | the field's type
    get(Object) : Object | the value of this field in that object
    getInt(Object) : int | the value of this int field in that object
    set(Object, Object) : void | puts a new value in this field of that object
    getModifiers() : int | public, private, static ... as a number for Modifier.toString
    setAccessible(boolean) : void | true opens a private field to this program
  `,"Method extends Object":`
    getName() : String | the method's name
    getReturnType() : Class | the type it gives back
    getParameterCount() : int | how many parameters it has
    isAnnotationPresent(Class) : boolean | does it carry this label, such as @Test?
    invoke(Object, Object...) : Object | calls the method on that object with these values
    getModifiers() : int | public, private, static ... as a number for Modifier.toString
    setAccessible(boolean) : void | true opens a private method to this program
  `,"Constructor extends Object":`
    newInstance(Object...) : Object | makes an object with this constructor
    getParameterCount() : int | how many parameters it has
    setAccessible(boolean) : void | true opens a private constructor to this program
  `,"RetentionPolicy extends Object":`
    static RUNTIME : RetentionPolicy | keep the label while the program runs, so reflection can see it
    static CLASS : RetentionPolicy | keep it in the .class file only
    static SOURCE : RetentionPolicy | the compiler reads it, then drops it
  `,"Modifier extends Object":`
    static toString(int) : String | the words, such as private static
    static isPrivate(int) : boolean | is it private?
    static isPublic(int) : boolean | is it public?
    static isStatic(int) : boolean | is it static?
  `,"Component extends Object":`
    setVisible(boolean) : void | shows it (true) or hides it (false)
    setEnabled(boolean) : void | can the user use it, or is it greyed out?
    setFont(Font) : void | the font of its text
    setForeground(Color) : void | the colour of its text
    setBackground(Color) : void | the colour behind it
    setPreferredSize(Dimension) : void | the size it would like to have
    setSize(int, int) : void | its width and height in pixels
    getWidth() : int | its width in pixels
    getHeight() : int | its height in pixels
    getFont() : Font | the font it uses now
    getForeground() : Color | the colour of its text now
    getBackground() : Color | the colour behind it now
    repaint() : void | asks for it to be drawn again
    isVisible() : boolean | is it shown?
    getSize() : Dimension | its width and height together
    getX() : int | how far from the left edge of its container
    getY() : int | how far from the top edge of its container
    setBounds(int, int, int, int) : void | its place and size: x, y, width, height
    setFocusable(boolean) : void | may it have the keyboard?
    requestFocusInWindow() : boolean | asks for the keyboard
    addMouseListener(MouseListener) : void | who is told about clicks on it
    addMouseMotionListener(MouseMotionListener) : void | who is told when the mouse moves over it
    addKeyListener(KeyListener) : void | who is told about keys, when it has the keyboard
  `,"Container extends Component":`
    add(Component) : Component | puts a part inside
    add(Component, Object) : void | puts a part in a place, such as BorderLayout.CENTER
    setLayout(LayoutManager) : void | how the parts inside are arranged
    remove(Component) : void | takes a part out
    removeAll() : void | takes every part out
    getComponentCount() : int | how many parts are inside
    getComponent(int) : Component | the part at that position (the first is 0)
  `,"JComponent extends Container":`
    setBorder(Border) : void | the edge or empty space around it
    setOpaque(boolean) : void | true = its background colour is painted
    setToolTipText(String) : void | a small note when the mouse rests on it
    paintComponent(Graphics) : void | Swing calls this to draw the part; override it to draw yourself
  `,"JPanel extends JComponent":"","JFrame extends Container":`
    setTitle(String) : void | the text in the title bar
    getTitle() : String | the text in the title bar now
    getContentPane() : Container | the area inside the frame, where the parts are
    addWindowListener(WindowListener) : void | who is told when the window opens or closes
    pack() : void | makes the window just large enough for its parts
    setDefaultCloseOperation(int) : void | what the X button does, such as JFrame.EXIT_ON_CLOSE
    setLocationRelativeTo(Component) : void | null = the middle of the screen
    setResizable(boolean) : void | can the user change its size?
    dispose() : void | closes this window
    static EXIT_ON_CLOSE : int | the X button ends the program
    static DISPOSE_ON_CLOSE : int | the X button closes only this window
  `,"JLabel extends JComponent":`
    setText(String) : void | changes the text it shows
    getText() : String | the text it shows now
    setHorizontalAlignment(int) : void | left, centre or right, such as JLabel.CENTER
    static CENTER : int | text in the middle
    static LEFT : int | text on the left
    static RIGHT : int | text on the right
  `,"JTextField extends JComponent":`
    getText() : String | what the user typed (always text)
    setText(String) : void | puts text in the box
    setEditable(boolean) : void | can the user type in it?
    addActionListener(ActionListener) : void | who is told when Enter is pressed in it
    setColumns(int) : void | how wide the box is
  `,"AbstractButton extends JComponent":`
    addActionListener(ActionListener) : void | who is told when it is clicked
    setText(String) : void | changes the words on it
    getText() : String | the words on it
    isSelected() : boolean | is it ticked?
    setSelected(boolean) : void | ticks it or clears the tick
  `,"JButton extends AbstractButton":"","JCheckBox extends AbstractButton":"","JRadioButton extends AbstractButton":"","JComboBox<E> extends JComponent":`
    getSelectedIndex() : int | the position of the chosen item (the first is 0)
    getSelectedItem() : Object | the chosen item; cast it to its type
    setSelectedIndex(int) : void | chooses the item at that position
    setSelectedItem(Object) : void | chooses this item
    addItem(E) : void | adds a choice to the list
    getItemCount() : int | how many choices
    addActionListener(ActionListener) : void | who is told when the choice changes
  `,ActionListener:`
    actionPerformed(ActionEvent) : void | Java calls this when the user acts
  `,"ActionEvent extends Object":`
    getSource() : Object | the part that was used (the button, for example)
    getActionCommand() : String | the text of the button that was used
  `,"Color extends Object":`
    static BLACK : Color | black
    static WHITE : Color | white
    static RED : Color | red
    static GREEN : Color | bright green
    static BLUE : Color | blue
    static YELLOW : Color | yellow
    static ORANGE : Color | orange
    static PINK : Color | pink
    static MAGENTA : Color | magenta
    static CYAN : Color | cyan
    static GRAY : Color | grey
    static LIGHT_GRAY : Color | light grey
    static DARK_GRAY : Color | dark grey
    getRed() : int | how much red, 0 to 255
    getGreen() : int | how much green, 0 to 255
    getBlue() : int | how much blue, 0 to 255
    darker() : Color | a darker version
    brighter() : Color | a brighter version
  `,"Font extends Object":`
    static PLAIN : int | ordinary letters
    static BOLD : int | thick letters
    static ITALIC : int | slanting letters
    getName() : String | the name of the font
    getSize() : int | its size in points
    getStyle() : int | PLAIN, BOLD, ITALIC or BOLD + ITALIC
    isBold() : boolean | is it bold?
    isItalic() : boolean | is it italic?
    deriveFont(float) : Font | the same font in another size
  `,"Dimension extends Object":`
    width : int | the width in pixels
    height : int | the height in pixels
  `,LayoutManager:"","BorderLayout extends Object, LayoutManager":`
    static CENTER : String | the middle, which takes the space left over
    static NORTH : String | along the top
    static SOUTH : String | along the bottom
    static EAST : String | the right side
    static WEST : String | the left side
  `,"GridLayout extends Object, LayoutManager":"","FlowLayout extends Object, LayoutManager":`
    static CENTER : int | parts in the middle of the row
    static LEFT : int | parts from the left
    static RIGHT : int | parts from the right
  `,"BorderFactory extends Object":`
    static createEmptyBorder(int, int, int, int) : Border | empty space: top, left, bottom, right
    static createLineBorder(Color) : Border | a thin line in this colour
    static createLineBorder(Color, int) : Border | a line in this colour and thickness
    static createTitledBorder(String) : Border | a line with a title in it
  `,"Graphics extends Object":`
    setColor(Color) : void | the colour for everything drawn after this
    setFont(Font) : void | the font for the text drawn after this
    drawLine(int, int, int, int) : void | a line from x1, y1 to x2, y2
    drawRect(int, int, int, int) : void | the outline of a rectangle: x, y, width, height
    fillRect(int, int, int, int) : void | a solid rectangle: x, y, width, height
    drawOval(int, int, int, int) : void | the outline of an oval in the box x, y, width, height
    fillOval(int, int, int, int) : void | a solid oval in the box x, y, width, height
    drawRoundRect(int, int, int, int, int, int) : void | a rectangle with round corners
    fillRoundRect(int, int, int, int, int, int) : void | a solid rectangle with round corners
    drawArc(int, int, int, int, int, int) : void | part of an oval: box, start angle, how many degrees
    fillArc(int, int, int, int, int, int) : void | a slice of an oval: box, start angle, how many degrees
    drawPolygon(int[], int[], int) : void | the outline through these corners: xs, ys, how many
    fillPolygon(int[], int[], int) : void | a solid shape through these corners: xs, ys, how many
    drawString(String, int, int) : void | text, starting at x with its base line at y
  `,"Graphics2D extends Graphics":`
    setStroke(Stroke) : void | how thick the lines are, such as new BasicStroke(5)
    rotate(double) : void | turns everything drawn after this (in radians)
  `,"MouseEvent extends Object":`
    getX() : int | how far from the left edge the mouse was
    getY() : int | how far from the top edge the mouse was
    getButton() : int | which button: 1 left, 2 middle, 3 right
    getClickCount() : int | 2 for a double click
    getSource() : Object | the part the mouse was on
  `,"KeyEvent extends Object":`
    getKeyCode() : int | the number of the key, such as KeyEvent.VK_LEFT
    getKeyChar() : char | the character the key types
    getSource() : Object | the part that has the keyboard
    static VK_LEFT : int | the left arrow key
    static VK_RIGHT : int | the right arrow key
    static VK_UP : int | the up arrow key
    static VK_DOWN : int | the down arrow key
    static VK_SPACE : int | the space bar
    static VK_ENTER : int | the Enter key
  `,MouseListener:"",MouseMotionListener:"",KeyListener:"","MouseAdapter extends Object, MouseListener, MouseMotionListener":"","KeyAdapter extends Object, KeyListener":"","Rectangle extends Object":`
    x : int | its left edge
    y : int | its top edge
    width : int | how wide it is
    height : int | how high it is
    contains(int, int) : boolean | is the point x, y inside it?
    intersects(Rectangle) : boolean | do the two boxes overlap?
  `,"Timer extends Object":`
    start() : void | begins to call its listener again and again
    stop() : void | stops calling
    isRunning() : boolean | is it working now?
    setDelay(int) : void | how many milliseconds between two calls
  `,"SwingUtilities extends Object":`
    static invokeLater(Runnable) : void | runs the job on the thread that draws the window
  `},Xe=new Set("byte short int long float double boolean char void".split(" ")),xe=new Set("public private protected static final abstract synchronized transient volatile native default strictfp".split(" ")),Jt=new Set("assert break case catch class continue do else enum extends finally for if implements import instanceof interface new package return super switch this throw throws try while true false null".split(" ")),dt=/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\d[\w]*(?:\.\d\w*|\.(?![\w.]))?)|([A-Za-z_$][\w$]*)|(->|\S)/g;function St(e){const t=[],n=[];dt.lastIndex=0;let s;for(;s=dt.exec(e);){const a=s.index,l=a+s[0].length,r=s[0];s[1]?n.push({s:a,e:r.startsWith("//")||!r.endsWith("*/")||r.length<4?l+1:l}):(s[2]&&n.push({s:a,e:r.length>1&&r.endsWith(r[0])?l:l+1}),s[3]&&n.push({s:a,e:l+1}),t.push({t:r,s:a,e:l,k:s[2]?r[0]==='"'?"str":"chr":s[3]?"num":s[4]?"id":"sym"}))}return{toks:t,quiet:n}}const G=(e,t=[],n=0,s=e)=>({name:e,args:t,dims:n,full:s}),Ee=G("Object"),Y=e=>e&&e.k==="id"&&!Jt.has(e.t)&&!xe.has(e.t);function ie(e,t){var r,d,g,p,b,k,C,L,w,I,B;if(!Y(e[t]))return null;let n=e[t].t,s=n,a=[];for(t++;((r=e[t])==null?void 0:r.t)==="."&&Y(e[t+1])&&!Xe.has(s);)s=e[t+1].t,n+="."+s,t+=2;if(((d=e[t])==null?void 0:d.t)==="<"){for(t++;e[t]&&e[t].t!==">";){if(e[t].t===","){t++;continue}if(e[t].t==="?"){if(t++,((g=e[t])==null?void 0:g.t)==="extends"||((p=e[t])==null?void 0:p.t)==="super"){const f=ie(e,t+1);if(!f)return null;a.push(f[0]),t=f[1]}else a.push(Ee);continue}const P=ie(e,t);if(!P)return null;if(a.push(P[0]),t=P[1],((b=e[t])==null?void 0:b.t)==="extends"){const f=ie(e,t+1);if(!f)return null;t=f[1]}}if(((k=e[t])==null?void 0:k.t)!==">")return null;t++}let l=0;for(;((C=e[t])==null?void 0:C.t)==="["&&((L=e[t+1])==null?void 0:L.t)==="]";)l++,t+=2;return((w=e[t])==null?void 0:w.t)==="."&&((I=e[t+1])==null?void 0:I.t)==="."&&((B=e[t+2])==null?void 0:B.t)==="."?[{...G(s,a,l+1,n),many:!0},t+3]:[G(s,a,l,n),t]}const he=e=>(e.args.length?`${e.full}<${e.args.map(he).join(", ")}>`:e.full)+(e.many?"[]".repeat(e.dims-1)+"...":"[]".repeat(e.dims));function ge(e,t){if(t&&Object.hasOwn(t,e.name)){const n=t[e.name];return{...n,dims:n.dims+e.dims,many:e.many}}return e.args.length?{...e,args:e.args.map(n=>ge(n,t))}:e}const Ke=(e,t)=>Object.fromEntries(e.map((n,s)=>[n,t[s]||Ee])),Be=e=>{var t;return((t=ie(St(e).toks,0))==null?void 0:t[0])||Ee},Re=e=>{const t=[];let n=0,s="";for(const a of e)a==="<"&&n++,a===">"&&n--,a===","&&!n?(t.push(s.trim()),s=""):s+=a;return s.trim()&&t.push(s.trim()),t};let Ce=null;function De(){if(Ce)return Ce;Ce=new Map;for(const[e,t]of Object.entries(Pt)){const[,n,s,a]=e.match(/^(\w+)(?:<([^>]*)>)?(?:\s+extends\s+(.*))?$/),l=t.split(`
`).map(r=>r.trim()).filter(Boolean).map(r=>{const[,d,g,p,b,k]=r.match(/^((?:static |protected )*)(\w+)(?:\(([^)]*)\))? : (\S.*?) \| (.+)$/)||(()=>{throw new Error(`javaCatalogue.js, ${n}: cannot read "${r}"`)})();return{kind:p===void 0?"field":"method",name:g,type:Be(b),note:k,params:p===void 0?null:Re(p).map(C=>({type:Be(C),name:""})),isStatic:d.includes("static"),access:d.includes("protected")?"protected":"public"}});Ce.set(n,{name:n,lib:!0,generics:s?Re(s):[],supers:a?Re(a).map(Be):[],members:l})}return Ce}function zt(e){const{toks:t,quiet:n}=St(e),s=i=>e.lastIndexOf(`
`,i-1)+1,a=i=>{const o=s(i);return e.slice(o,i).match(/^\s*/)[0].length},l=i=>!e.slice(s(i.s),i.s).trim(),r=new Array(t.length).fill(-1);{const i=[];t.forEach((o,m)=>{var u;if(o.k==="sym")if(o.t==="("||o.t==="[")i.push(m);else if(o.t===")"||o.t==="]"){const x=i[i.length-1];x!==void 0&&t[x].t===(o.t===")"?"(":"[")&&(r[x]=m,r[m]=x,i.pop())}else(o.t==="}"||o.t===";"&&i.length&&!["for","try"].includes((u=t[i[i.length-1]-1])==null?void 0:u.t))&&(i.some(x=>t.slice(x,m).some(v=>v.t==="{"))||(i.length=0))})}const g=t.filter(i=>i.k==="sym"&&i.t==="{").length!==t.filter(i=>i.k==="sym"&&i.t==="}").length,p={open:-1,close:t.length,parent:null,kids:[]},b=new Array(t.length),k=[];let C=p;const L=i=>{C.close=i,C=C.parent};t.forEach((i,o)=>{if(g&&C!==p&&i.t==="class"&&a(i.s)===0){let m=o;for(;m>0&&xe.has(t[m-1].t);)m--;if(l(t[m])&&t[m].s===s(t[m].s))for(;C!==p;)L(m)}if(i.k==="sym"&&i.t==="}"){if(C===p){b[o]=p;return}if(g&&l(i)){const m=a(i.s);if(m>C.indent){b[o]=C;return}for(;C.parent!==p&&C.indent>m;)L(o)}L(o),b[o]=C;return}if(b[o]=C,i.k==="sym"&&i.t==="{"){const m={open:o,close:t.length,parent:C,kids:[],indent:a(i.s)};C.kids.push(m),k.push(m),C=m}});const w=[];t.forEach((i,o)=>{var x,v,F,M,J;if(i.k!=="id"||!(["class","interface","enum"].includes(i.t)||i.t==="record"&&["(","<"].includes((x=t[o+2])==null?void 0:x.t))||((v=t[o-1])==null?void 0:v.t)==="."||!Y(t[o+1]))return;const m={name:t[o+1].t,kind:i.t,generics:[],supers:[],members:[],outer:null,block:null,isStatic:!1,access:"package"};for(let R=o-1;R>=0&&xe.has(t[R].t);R--)t[R].t==="static"&&(m.isStatic=!0),["private","public","protected"].includes(t[R].t)&&(m.access=t[R].t);let u=o+2;if(((F=t[u])==null?void 0:F.t)==="<"){const R=ie(t,o+1);R&&(m.generics=R[0].args.map(H=>H.name),u=R[1])}if(i.t==="record"&&((M=t[u])==null?void 0:M.t)==="("&&r[u]>0){const R=r[u];for(let H=u+1;H<R;){const q=ie(t,H);if(!q||!Y(t[q[1]])){H++;continue}const ee={name:t[q[1]].t,type:q[0],isStatic:!1,at:q[1]};m.members.push({...ee,kind:"field",access:"private",note:""},{...ee,kind:"method",params:[],access:"public",note:"reads this part of the record"}),H=q[1]+1}u=R+1}for(;t[u]&&(t[u].t==="extends"||t[u].t==="implements"||t[u].t===",");){const R=ie(t,u+1);if(!R)break;m.supers.push(R[0]),u=R[1]}((J=t[u])==null?void 0:J.t)==="{"&&(m.block=k.find(R=>R.open===u)),m.block&&(m.block.cls=m),w.push(m)}),k.forEach(i=>{var x,v;if(i.cls||((x=t[i.open-1])==null?void 0:x.t)!==")"||r[i.open-1]<0)return;let o=r[i.open-1]-1,m=o;for(;m>0&&t[m].t!=="new"&&o-m<12&&!["(",")",";","{","}"].includes(t[m].t);)m--;const u=((v=t[m])==null?void 0:v.t)==="new"&&ie(t,m+1);u&&u[1]===o+1&&(i.cls={name:"",kind:"class",generics:[],supers:[u[0]],members:[],outer:null,block:i,access:"package"},w.push(i.cls))});const I=i=>{for(;i&&!i.cls;)i=i.parent;return i?i.cls:null};w.forEach(i=>{i.block&&(i.outer=I(i.block.parent))});const B=[],P=i=>{var m;const o=t[i-1];return!o||o.t==="@"?!o:(o.k==="sym"?[";","{","}","(",",",")",":",">"].includes(o.t):xe.has(o.t)||o.t==="instanceof"||o.t==="else"||o.t==="do")||((m=t[i-2])==null?void 0:m.t)==="@"?!0:l(t[i])&&o.t!=="."&&o.t!=="new"&&o.t!=="return"},f=i=>{const o=b[i];for(;i<o.close&&!(b[i]===o&&t[i].t===";");)i++;return i},E=i=>{var u;let o=r[i]<0?i:r[i]+1;if(((u=t[o])==null?void 0:u.t)==="throws")for(;t[o]&&t[o].t!=="{"&&t[o].t!==";";)o++;const m=k.find(x=>x.open===o);return m?m.close:f(Math.min(o,t.length-1))},S=new Array(t.length).fill(-1);{const i=[];t.forEach((o,m)=>{for(;i.length&&r[i[i.length-1]]<m;)i.pop();i.length&&(S[m]=i[i.length-1]),(o.t==="("||o.t==="[")&&o.k==="sym"&&r[m]>m&&i.push(m)}),t.forEach((o,m)=>{S[m]>=0&&b[m].open>S[m]&&(S[m]=-1)})}let j=-1;t.forEach((i,o)=>{var U,Q,D,ne,te,Oe,_,se,de,Ie,we,ve,je;if(i.t==="->"){const $=((U=t[o-1])==null?void 0:U.t)===")"&&r[o-1]>=0?t.slice(r[o-1]+1,o-1).filter(Y):Y(t[o-1])?[t[o-1]]:[],N=k.find(V=>V.open===o+1),X=N?N.close:S[o]>=0?r[S[o]]:f(o);$.length>1&&!t.slice(r[o-1]+1,o-1).some(V=>V.t===",")||$.forEach(V=>B.push({name:V.t,type:null,from:o,to:X}));return}if(o<j||!Y(i)||!P(o))return;let m=o,u=[];if(((Q=t[o-1])==null?void 0:Q.t)===">"){let $=o-1,N=0;for(;$>0&&![";","{","}","("].includes(t[$].t);$--)if(t[$].t===">")N++;else if(t[$].t==="<"&&--N===0)break;if(t[$].t!=="<"||!(xe.has((D=t[$-1])==null?void 0:D.t)||[";","{","}"].includes((ne=t[$-1])==null?void 0:ne.t)))return;u=t.slice($+1,o-1).filter((X,ae)=>Y(X)&&["<",","].includes(t[$+ae].t)&&(ae===0||t[$+ae].t===",")).map(X=>X.t),m=$}const x=ie(t,o);if(!x||!Y(t[x[1]])||Xe.has(t[x[1]].t))return;const[v,F]=x;if(e.slice(t[F-1].e,t[F].s).includes(`
`))return;const M=b[o],J=S[o],R=[];for(let $=m-1;$>=0&&xe.has(t[$].t);$--)R.push(t[$].t);const H=I(M),q=(H==null?void 0:H.kind)==="interface",ee=R.find($=>["private","public","protected"].includes($))||(q?"public":"package");if(((te=t[F+1])==null?void 0:te.t)==="("){const $=r[F+1],N=$>=0?(Oe=t[$+1])==null?void 0:Oe.t:null;if(!(R.length||J<0&&(N==="{"||N==="throws"||q&&M===(H==null?void 0:H.block)))||!H||v.name==="var"||v.name==="record")return;const ae=[];let V=F+2;for(;$>=0&&V<$;){if(t[V].t===","||t[V].t==="final"){V++;continue}const re=ie(t,V);if(!re||!Y(t[re[1]])){V++;continue}ae.push({type:re[0],name:t[re[1]].t}),V=re[1]+1}const be=Ke(u,[]);H.members.push({kind:"method",name:t[F].t,type:ge(v,be),params:ae.map(re=>({...re,type:ge(re.type,be)})),isStatic:R.includes("static"),access:ee,note:"",at:F});return}if(v.name==="void"||J>=0&&t[J].t==="[")return;const O=J<0&&H&&(M===H.block||R.some($=>$!=="final")),T=J>=0?E(J):M.close;let z=F;for(;Y(t[z]);){let $=0,N=z+1;for(;((_=t[N])==null?void 0:_.t)==="["&&((se=t[N+1])==null?void 0:se.t)==="]";)$++,N+=2;const X={name:t[z].t,type:{...v,dims:v.dims+$},from:z,to:T};if(v.name==="var"&&(X.type=null,((de=t[N])==null?void 0:de.t)==="="?X.init=[N+1,f(N)]:((Ie=t[N])==null?void 0:Ie.t)===":"&&(X.each=[N+1,J>=0?r[J]:N+1])),O?H.members.push({kind:"field",name:X.name,type:X.type,isStatic:R.includes("static")||q,access:ee,note:"",at:z}):B.push(X),J>=0&&((we=t[J-1])==null?void 0:we.t)!=="for")break;const ae=b[N];for(;t[N]&&![",",";",")",":"].includes(t[N].t)||t[N]&&b[N]!==ae;)r[N]>N&&(N=r[N]),N++;if(((ve=t[N])==null?void 0:ve.t)!==","||t.slice(z,N).some((V,be)=>V.t==="("&&r[z+be]<0)||!["=",",",";","["].includes((je=t[N+2])==null?void 0:je.t))break;z=N+1,j=Math.max(j,z+1)}}),w.filter(i=>i.kind==="enum"&&i.block).forEach(i=>{let o=!0;for(let u=i.block.open+1;u<i.block.close&&t[u].t!==";";u++)b[u]!==i.block||S[u]>=0||(o&&Y(t[u])?(i.members.push({kind:"field",name:t[u].t,type:G(i.name),isStatic:!0,access:"public",note:"",at:u}),o=!1):t[u].t===","&&(o=!0));const m=(u,x,v,F,M)=>i.members.push({kind:"method",name:u,type:x,params:v,isStatic:F,access:"public",note:M});m("values",G(i.name,[],1),[],!0,"all the constants, as an array"),m("valueOf",G(i.name),[{type:G("String"),name:""}],!0,"the constant with this name"),m("name",G("String"),[],!1,"the constant's name"),m("ordinal",G("int"),[],!1,"its position in the list (the first is 0)")});const y=new Map;return t.forEach((i,o)=>{var x;if(i.t!=="extends"||!Y(t[o-1])||!["<",","].includes((x=t[o-2])==null?void 0:x.t))return;const m=ie(t,o+1),u=t[o-1].t;m&&y.set(u,y.has(u)&&he(y.get(u))!==he(m[0])?Ee:m[0])}),{code:e,toks:t,quiet:n,mate:r,blockAt:b,root:p,classes:w,vars:B,bounds:y,classOfBlock:I}}function Ut(e,t){const{toks:n,mate:s,classes:a,vars:l}=e,r=f=>a.find(E=>E.name===f&&f),d=f=>r(f)||De().get(f)||null,g=e.classOfBlock(e.blockAt[Math.min(t,n.length-1)]||e.root),p=(f,E=[])=>{const S=[],j=new Set,y=(o,m)=>{!o||j.has(o)||(j.add(o),S.push({c:o,map:m}),o.supers.forEach(u=>{const x=ge(u,m),v=d(u.name);v&&y(v,Ke(v.generics,x.args))}))};y(f,Ke(f.generics,E));const i=De().get("Object");return j.has(i)||S.push({c:i,map:{}}),S},b=(f,E,S,j,y)=>{for(const{c:i,map:o}of p(f,E)){const m=i.members.filter(v=>v.name===S&&v.kind===j);if(!m.length)continue;const u=j==="method"?m.filter(v=>v.params.length===y):m,x=[...new Set((u.length?u:m).map(v=>v.type?he(ge(v.type,o)):""))];return x.length!==1||!x[0]?null:ge((u.length?u:m)[0].type,o)}return null};let k=0;const C=(f,E)=>{let S=null;for(const j of l)j.name===f&&j.from<E&&E<=j.to&&(!S||j.from>S.from)&&(S=j);if(S){if(S.type)return{type:S.type};if(S.init)return w(...S.init);if(S.each){const j=w(...S.each);return j!=null&&j.type?L(j.type):null}return null}for(let j=e.classOfBlock(e.blockAt[Math.min(E,n.length-1)]);j;j=j.outer)if(p(j).some(({c:y})=>y.members.some(i=>i.kind==="field"&&i.name===f))){const y=b(j,j.generics.map(i=>G(i)),f,"field");return y?{type:y}:null}return r(f)||De().has(f)&&f!=="State"?{cls:!0,name:f}:null},L=f=>{if(f.dims)return{type:{...f,dims:f.dims-1}};const E=d(f.name),S=E&&p(E,f.args).find(j=>j.c.name==="Iterable");return S?{type:S.map.E||S.map.T||Ee}:null},w=(f,E)=>{if(k++>20||E<=f)return null;const S=I(E);return S&&S.start===f?S:null},I=f=>{var j,y,i,o,m,u,x,v,F,M,J,R,H,q,ee;const E=n[f-1];if(!E||k++>200)return null;if(E.k==="str")return{type:G("String"),start:f-1};if(E.t==="]"&&E.k==="sym"){const O=s[f-1];if(O<1)return null;const T=I(O);return!((j=T==null?void 0:T.type)!=null&&j.dims)||T.made?null:{type:{...T.type,dims:T.type.dims-1},start:T.start}}if(E.t===")"&&E.k==="sym"){const O=s[f-1];if(O<0)return null;let T=O-1;if(((y=n[T])==null?void 0:y.t)===">"){let U=0;do n[T].t===">"&&U++,n[T].t==="<"&&U--,T--;while(T>0&&U>0)}if(Y(n[T])||["this","super"].includes((i=n[T])==null?void 0:i.t)){if(!Y(n[T]))return null;let U=T;for(;((o=n[U-1])==null?void 0:o.t)==="."&&Y(n[U-2]);)U-=2;if(((m=n[U-1])==null?void 0:m.t)==="new"){const D=ie(n,U);return!D||D[1]!==O||!d(D[0].name)?null:{type:D[0],start:U-1}}if(T!==O-1)return null;const Q=O+1===f-1?0:1+B(O,f-1);if(((u=n[T-1])==null?void 0:u.t)==="."){const D=I(T-1);if(!D)return null;const ne=P(D,n[T].t,Q);return ne&&{type:ne,start:D.start}}for(let D=e.classOfBlock(e.blockAt[T]);D;D=D.outer)if(p(D).some(({c:ne})=>ne.members.some(te=>te.kind==="method"&&te.name===n[T].t))){const ne=b(D,D.generics.map(te=>G(te)),n[T].t,"method",Q);return ne&&{type:ne,start:T}}return null}if(((x=n[T])==null?void 0:x.k)==="id"&&!["return","else","do","case","throw","assert"].includes(n[T].t))return null;if(((v=n[O+1])==null?void 0:v.t)==="("&&s[O+1]>0){const U=ie(n,O+2);if(U&&U[1]===s[O+1]&&U[1]+1<f-1){let Q=!0;for(let D=U[1]+1;D<f-1;D++)s[D]>D?D=s[D]:n[D].k==="sym"&&n[D].t!=="."&&(Q=!1);return Q&&d(U[0].name)?{type:U[0],start:O}:null}}const z=w(O+1,f-1);return z!=null&&z.type?{type:z.type,start:O}:null}if(E.k!=="id")return null;if(E.t==="this"){if(((F=n[f-2])==null?void 0:F.t)==="."){const T=r((M=n[f-3])==null?void 0:M.t);return T?{type:G(T.name,T.generics.map(z=>G(z))),self:T,start:f-3}:null}const O=e.classOfBlock(e.blockAt[f-1]);return O?{type:G(O.name,O.generics.map(T=>G(T))),self:O,start:f-1}:null}if(E.t==="super"){const O=e.classOfBlock(e.blockAt[f-1]);if(!O)return null;const T=O.supers.find(z=>d(z.name)&&O.kind!=="interface");return!T&&O.supers.length?null:{type:T||Ee,viaSuper:!0,start:f-1}}if(E.t==="class"&&((J=n[f-2])==null?void 0:J.t)==="."){const O=I(f-2);return O!=null&&O.cls?{type:G("Class"),start:O.start}:null}if(!Y(E)||Xe.has(E.t))return null;if(((R=n[f-2])==null?void 0:R.t)==="."){const O=I(f-2);if(!O)return null;if(O.cls&&(a.find(Q=>{var D;return Q.name===E.t&&((D=Q.outer)==null?void 0:D.name)===O.name})||O.name==="Thread"&&E.t==="State"))return{cls:!0,name:E.t,start:O.start};if((H=O.type)!=null&&H.dims)return null;const T=O.self||d(O.cls?O.name:O.type.name),z=T&&b(T,((q=O.type)==null?void 0:q.args)||[],E.t,"field");return z?{type:z,start:O.start}:null}const S=C(E.t,f-1);return S&&{...S,start:f-1,isNew:((ee=n[f-2])==null?void 0:ee.t)==="new"}},B=(f,E)=>{let S=0;for(let j=f+1;j<E;j++)s[j]>j?j=s[j]:n[j].t===","&&e.blockAt[j]===e.blockAt[f]&&S++;return S},P=(f,E,S)=>{var y,i;if((y=f.type)!=null&&y.dims)return E==="clone"?f.type:null;const j=f.self||d(f.cls?f.name:f.type.name);return j?b(j,((i=f.type)==null?void 0:i.args)||[],E,"method",S):null};return{before:I,find:d,own:r,family:p,here:g}}const Ne=(e,t)=>e.quiet.some(n=>t>n.s&&t<n.e),$e=e=>{for(;e!=null&&e.outer;)e=e.outer;return e};function Ht(e,t){var j,y;const n=e.slice(Math.max(0,t-200),t).match(/\.([A-Za-z_$][\w$]*)?$/);if(!n)return null;const s=n[1]||"",a=t-s.length-1,l=zt(e);if(Ne(l,a)||Ne(l,a+1)||Ne(l,t))return null;const r=l.toks.findIndex(i=>i.s===a&&i.t===".");if(r<1||l.toks[r-1].t===".")return null;const d=e.slice(e.lastIndexOf(`
`,a)+1,a);if(/^\s*(import|package)\b/.test(d))return null;const g=Ut(l,r),p=g.before(r);if(!p)return null;p.type&&!p.type.dims&&!p.self&&!g.find(p.type.name)&&l.bounds.has(p.type.name)&&(p.type=l.bounds.get(p.type.name));const b=(i,o,m)=>{const u=s.toLowerCase(),x=m.filter(v=>v.name.toLowerCase().startsWith(u));return x.length?{title:i,isStatic:o,dot:a,prefix:s,items:x}:null};if((j=p.type)!=null&&j.dims)return b(he(p.type),!1,[{kind:"field",name:"length",sig:"length",ret:"int",note:"how many boxes the array has (no brackets after it)"},{kind:"method",name:"clone",sig:"clone()",ret:he(p.type),note:"a copy of the array"}]);const k=!!p.cls,C=p.self||g.find(k?p.name:p.type.name);if(!C)return null;const L=$e(g.here),w=p.self||p.viaSuper,I=[],B=new Set,P=g.family(C,((y=p.type)==null?void 0:y.args)||[]),f=k?l.classes.filter(i=>i.name&&i.outer===C&&!(i.access==="private"&&$e(i)!==L)):[],E=i=>({kind:"class",name:i.name,sig:i.name,ret:i.kind,note:""});if(p.isNew)return b(C.name,!0,f.map(E));for(const{c:i,map:o}of P){if(k&&i!==C&&i.kind==="interface")continue;const m=i.lib?i.members:[...i.members.filter(u=>u.kind==="field"),...i.members.filter(u=>u.kind==="method")];for(const u of m){if(!!u.isStatic!==k||u.access==="private"&&(i!==C||$e(i)!==L||!L)||i.lib&&u.access==="protected"&&!w)continue;const x=(u.params||[]).map(M=>he(ge(M.type,o))),v=u.kind==="field"?u.name:`${u.name}(${x.join()})`;if(B.has(v))continue;B.add(v);const F=u.kind==="field"?u.name:`${u.name}(${x.map((M,J)=>u.params[J].name?`${M} ${u.params[J].name}`:M).join(", ")})`;I.push({kind:u.kind,name:u.name,sig:F,ret:u.type?he(ge(u.type,o)):"?",note:u.note})}}I.push(...f.map(E)),k&&/\bClass\s*<|\bjava\.lang\.(?:reflect|annotation)\b/.test(e)&&I.push({kind:"field",name:"class",sig:"class",ret:"Class",note:"the Class object that describes this class (reflection)"});const S=k?C.name:p.self?p.self.name||he(p.self.supers[0]):he(p.type);return b(S,k,I)}const ht=(e,t)=>{try{return Ht(e,t)}catch(n){return console.warn("member list:",n),null}};function Kt(e,t){const[n,s]=A.useState(null),a=A.useRef(null),l=(g,p)=>s(b=>p?{code:g,found:p}:b&&null),r=(g,p)=>{if(!e)return;const b=ht(g,p);b||(a.current=null),l(g,b&&a.current===g.slice(0,b.dot)?null:b)},d=e&&n&&n.code===t?n.found:null;return{open:d,typed:r,moved:(g,p)=>{if(!d||g===p&&g===d.dot+1+d.prefix.length)return;const b=g===p?ht(t,g):null;l(t,b&&b.dot===d.dot?b:null)},hide:()=>{d&&(a.current=t.slice(0,d.dot),s(null))},close:()=>s(g=>g&&null)}}const _t=A.lazy(()=>Bt(()=>import("./MemberList-mGspUMm6.js"),__vite__mapDeps([0,1,2,3])).catch(()=>({default:()=>null}))),Vt=new Set("abstract assert boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long new package private protected public return short static super switch this throw throws try var void while true false null".split(" ")),Yt=new Set("System String Scanner Math Integer Double Character Boolean Object out in println print printf nextInt nextLine nextDouble next length charAt equals main args".split(" "));function Gt(e){const t=/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\b\d+(?:\.\d+)?[LlFfDd]?\b)|([A-Za-z_]\w*)|(\s+|.)/g,n=[];let s,a=0;for(;s=t.exec(e);){const[l,r,d,g,p]=s;let b=h.text,k={};r&&r.startsWith("// ✎")?(b=h.bronze,k.background=me(h.amber,"2E")):r?(b=h.com,k.fontStyle="italic"):d?b=h.str:g?b=h.num:p&&Vt.has(p)?(b=h.kw,k.fontWeight=600):p&&Yt.has(p)&&(b=h.fn),n.push(c.jsx("span",{style:{color:b,...k},children:l},a++))}return n}const ut=22;function qt({value:e,onChange:t,onRun:n,allowPaste:s=!1,minLines:a=6,readOnly:l=!1,label:r="Main.java",members:d=!1}){const g=A.useRef(null),p=A.useRef(null),b=A.useRef(null),[k,C]=A.useState(""),L=Math.max(a,e.split(`
`).length),w=Kt(d&&!l,e),I=(y,i,o=i)=>{t(y),w.typed(y,o),requestAnimationFrame(()=>{g.current&&(g.current.selectionStart=i,g.current.selectionEnd=o)})},B=y=>{const i=y.target.value,o=y.target.selectionStart,m=i.split(`
`),u=e.split(`
`),x=i.slice(0,o).split(`
`).length-1,v=u[x],F=m[x];if(m.length===u.length&&v!==F&&v!==void 0&&Ae.test(v)){let M=0;for(;M<v.length&&M<F.length&&v[M]===F[M];)M++;let J=0;for(;J<v.length-M&&J<F.length-M&&v[v.length-1-J]===F[F.length-1-J];)J++;const R=v.match(Ae)[1]+F.slice(M,F.length-J);m[x]=R,I(m.join(`
`),m.slice(0,x).join(`
`).length+(x?1:0)+R.length);return}t(i),w.typed(i,o)},P=y=>{const i=y.target,o=i.selectionStart,m=i.selectionEnd;if(y.key==="Escape"&&w.hide(),(y.ctrlKey||y.metaKey)&&y.key==="Enter"){y.preventDefault(),w.close(),n==null||n();return}if(o===m&&!y.ctrlKey&&!y.metaKey&&!y.altKey&&(y.key.length===1||y.key==="Backspace"||y.key==="Delete")){const u=e.lastIndexOf(`
`,o-1)+1,x=e.indexOf(`
`,o),v=x<0?e.length:x,F=e.slice(u,v).match(Ae);if(F){y.preventDefault();const M=F[1]+(y.key.length===1?y.key:"");I(e.slice(0,u)+M+e.slice(v),u+M.length);return}}if(y.key==="Tab"){y.preventDefault();const u=e.lastIndexOf(`
`,o-1)+1;if(y.shiftKey){const x=e.slice(u).match(/^ {1,4}/);x&&I(e.slice(0,u)+e.slice(u+x[0].length),Math.max(u,o-x[0].length))}else if(o!==m){const x=e.slice(u,m).replace(/^/gm,"    ");I(e.slice(0,u)+x+e.slice(m),o+4,u+x.length)}else I(e.slice(0,o)+"    "+e.slice(m),o+4);return}if(y.key==="Enter"){y.preventDefault();const u=e.lastIndexOf(`
`,o-1)+1,x=e.slice(u,o);let v=x.match(/^ */)[0];/\{\s*(\/\/.*)?$/.test(x)&&(v+="    ");const F=`
`+v;I(e.slice(0,o)+F+e.slice(m),o+F.length);return}if(y.key==="}"&&o===m){const u=e.lastIndexOf(`
`,o-1)+1,x=e.slice(u,o);if(/^ {4,}$/.test(x)){y.preventDefault(),I(e.slice(0,o-4)+"}"+e.slice(m),o-3);return}}if(y.key==="Backspace"&&o===m&&o>0){const u=e.lastIndexOf(`
`,o-1)+1,x=e.slice(u,o);x.length&&/^ +$/.test(x)&&x.length%4===0&&(y.preventDefault(),I(e.slice(0,o-4)+e.slice(o),o-4))}},f=y=>{s||(y.preventDefault(),C("Type it in yourself — that's how your fingers learn Java. ✍️"),setTimeout(()=>C(""),2600))},E=()=>{if(p.current&&g.current){const{scrollTop:y,scrollLeft:i}=g.current;p.current.style.transform=`translate(${-i}px, ${-y}px)`,b.current.style.transform=`translateY(${-y}px)`}};A.useLayoutEffect(E);const S={margin:0,padding:"10px 12px",fontFamily:Z,fontSize:14.5,lineHeight:`${ut}px`,whiteSpace:"pre",overflow:"auto",tabSize:4,border:"none",letterSpacing:0,fontVariantLigatures:"none",fontFeatureSettings:'"liga" 0, "calt" 0'},j=`min(${Math.min(L,22)*ut+36}px, max(170px, calc(var(--fh-vh, 1vh) * 100 - 190px)))`;return c.jsxs("div",{style:{border:`1.5px solid ${h.borderStrong}`,borderRadius:10,overflow:"hidden",background:h.codeBg,position:"relative"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"6px 12px",background:h.deep,borderBottom:`1px solid ${h.border}`,fontSize:12,color:h.slate},children:[c.jsx("span",{style:{width:9,height:9,borderRadius:5,background:h.amber}}),c.jsx("span",{style:{fontFamily:Z},children:r}),c.jsx("span",{style:{marginLeft:"auto",color:h.muted,fontSize:11},children:l?"read only":"Tab = indent · Ctrl+Enter = run"})]}),c.jsxs("div",{style:{display:"flex",height:j},children:[c.jsx("div",{style:{overflow:"hidden",minWidth:40,background:h.gutter,borderRight:`1px solid ${h.border}`,userSelect:"none"},children:c.jsx("div",{ref:b,"data-fh-gutter":!0,style:{...S,overflow:"visible",padding:"10px 8px",textAlign:"right",color:h.muted,willChange:"transform"},children:Array.from({length:Math.max(L,e.split(`
`).length)},(y,i)=>c.jsx("div",{children:i+1},i))})}),c.jsxs("div",{style:{position:"relative",flex:1,minWidth:0},children:[c.jsx("div",{"aria-hidden":!0,style:{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none"},children:c.jsxs("pre",{ref:p,"data-fh-code-layer":!0,style:{...S,overflow:"visible",minWidth:"100%",minHeight:"100%",boxSizing:"border-box",width:"max-content",color:h.text,willChange:"transform"},children:[Gt(e),`
`]})}),c.jsx("textarea",{ref:g,value:e,readOnly:l,onChange:B,onKeyDown:l?void 0:P,onSelect:y=>w.moved(y.target.selectionStart,y.target.selectionEnd),onBlur:w.close,onScroll:E,onPaste:f,onDrop:f,spellCheck:!1,autoCorrect:"off",autoCapitalize:"off",autoComplete:"off","data-gramm":"false","aria-label":"Java code editor",style:{...S,position:"absolute",inset:0,width:"100%",height:"100%",resize:"none",outline:"none",background:"transparent",color:"transparent",caretColor:h.text}})]})]}),w.open&&c.jsx(A.Suspense,{fallback:null,children:c.jsx(_t,{list:w.open,pre:p,ta:g})}),k&&c.jsx("div",{style:{position:"absolute",left:"50%",bottom:12,transform:"translateX(-50%)",background:h.navy,color:"#fff",padding:"8px 14px",borderRadius:8,fontSize:13,boxShadow:"0 4px 14px rgba(0,0,0,.18)",whiteSpace:"nowrap"},children:k})]})}const Xt=7;function Zt({unitId:e,exam:t=!1,teacher:n=!1}={}){if(n)return!0;if(t)return!1;const s=String(e||"");if(/^LabExp/.test(s)||/^UnitTK_/.test(s))return!0;const a=s.match(/^Unit(\d+)_/);return!!a&&Number(a[1])>=Xt}const Qt=`class FhThreads {
    static int base = 0;
    static void pause() throws InterruptedException {
        Thread.sleep(1);
        for (int k = 0; k < 1024; k++) {
            FhGuard.tick();
        }
    }
    static void begin() {
        Thread.currentThread().setName("main");
        base = Thread.activeCount();
    }
    static void end() {
        try {
            while (Thread.activeCount() > base) {
                pause();
            }
        } catch (InterruptedException e) {
        }
    }
    static void join(Thread t) throws InterruptedException {
        while (t.getState() != Thread.State.NEW && t.getState() != Thread.State.TERMINATED) {
            pause();
        }
    }
    static boolean alive(Thread t) {
        return t.getState() != Thread.State.NEW && t.getState() != Thread.State.TERMINATED;
    }
}`,Et=String.raw`([A-Za-z_]\w*(?:\[[^\]\n]*\])?(?:\.[A-Za-z_]\w*(?:\[[^\]\n]*\])?)*)`,en=new RegExp(String.raw`(^|[;{}\s])${Et}\.join\(\s*\)\s*;`,"gm"),tn=new RegExp(String.raw`(^|[^\w.])${Et}\.isAlive\(\s*\)`,"gm"),nn=e=>/\b(Thread|Runnable)\b/.test(e);function jt(e){const t=/\bstatic\s+void\s+main\s*\([^)]*\)[^{;]*\{/.exec(e);if(!t)return null;const n=t.index+t[0].length-1;let s=0;for(let a=n;a<e.length;a++){const l=e[a],r=e[a+1];if(l==="/"&&r==="/"){if(a=e.indexOf(`
`,a),a<0)return null;continue}if(l==="/"&&r==="*"){if(a=e.indexOf("*/",a+2),a<0)return null;a++;continue}if(l==='"'||l==="'"){for(a++;a<e.length&&e[a]!==l;a++)if(e[a]==="\\"&&a++,e[a]===`
`)return null;continue}if(l==="{")s++;else if(l==="}"&&--s===0)return{open:n,close:a}}return null}function an(e,{wrapMain:t=!0}={}){if(!nn(e)||/\bclass\s+FhThreads\b/.test(e))return{src:e,extraFrom:null};let n=e.replace(en,(l,r,d)=>`${r}FhThreads.join(${d});`).replace(tn,(l,r,d)=>`${r}FhThreads.alive(${d})`);const s=t?jt(n):null;s&&(n=n.slice(0,s.open+1)+" FhThreads.begin(); try {"+n.slice(s.open+1,s.close)+"} finally { FhThreads.end(); }"+n.slice(s.close));const a=e.split(`
`).length;return{src:n+`
`+Qt,extraFrom:a+1}}const on=`class FhFileWriter extends java.io.FileWriter {
    FhFileWriter(String f, boolean append) throws java.io.IOException { super(end(new java.io.File(f), append)); }
    FhFileWriter(java.io.File f, boolean append) throws java.io.IOException { super(end(f, append)); }
    static java.io.FileDescriptor end(java.io.File f, boolean append) throws java.io.IOException {
        java.io.FileOutputStream o = new java.io.FileOutputStream(f, append);
        if (append) o.getChannel().position(o.getChannel().size());
        return o.getFD();
    }
}
class FhFileOutputStream extends java.io.FileOutputStream {
    FhFileOutputStream(String f, boolean append) throws java.io.IOException { this(new java.io.File(f), append); }
    FhFileOutputStream(java.io.File f, boolean append) throws java.io.IOException {
        super(f, append);
        if (append) getChannel().position(getChannel().size());
    }
}`,sn=`class FhObjectInputStream extends java.io.ObjectInputStream {
    FhObjectInputStream(java.io.InputStream in) throws java.io.IOException { super(in); }
    protected Class<?> resolveClass(java.io.ObjectStreamClass d) throws java.io.IOException, ClassNotFoundException {
        try {
            return Class.forName(d.getName(), false, FhObjectInputStream.class.getClassLoader());
        } catch (ClassNotFoundException e) {
            return super.resolveClass(d);
        }
    }
}`,Me="File(?:Writer|OutputStream)|ObjectInputStream",rn=e=>e.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g,t=>t.replace(/[^\n]/g," "));function ln(e,t){let n=0,s=-1;for(let a=t;a<e.length;a++){const l=e[a];if(l==="("||l==="["||l==="{")n++;else if(l===")"||l==="]"||l==="}"){if(--n===0)return s>0&&!/charset/i.test(e.slice(s,a))}else if(l===","&&n===1){if(s>0)return!1;s=a}}return!1}function cn(e){const t={src:e,extraFrom:null};if(!new RegExp(`\\bnew\\s+(?:java\\.io\\.)?(?:${Me})\\b`).test(e))return t;const n=rn(e);if(new RegExp(`\\bclass\\s+(?:Fh)?(?:${Me})\\b`).test(n))return t;let s="",a=0;const l=new Set;for(const r of n.matchAll(new RegExp(`\\bnew(\\s+)(?:java\\.io\\.)?(${Me})\\s*\\(`,"g"))){const d=r[2]==="ObjectInputStream";!d&&!ln(n,r.index+r[0].length-1)||(l.add(d?sn:on),s+=`${e.slice(a,r.index)}new${r[1]}Fh${r[2]}(`,a=r.index+r[0].length)}return a?{src:`${s}${e.slice(a)}
${[...l].join(`
`)}`,extraFrom:e.split(`
`).length+1}:t}const dn=`class FhWindow extends java.awt.EventQueue {
    static int runs = 0;
    static int depth = 0;
    static java.lang.reflect.Field limit;
    static void begin() {
        if (runs++ > 0) return;
        System.setProperty("fh.run", "1");
        System.setProperty("fh.live", "");
        for (java.awt.Window w : java.awt.Window.getWindows()) w.dispose();
        java.awt.EventQueue now = java.awt.Toolkit.getDefaultToolkit().getSystemEventQueue();
        if (!now.getClass().getName().equals("FhWindow")) now.push(new FhWindow());
    }
    static void end() {
        if (--runs == 0) System.setProperty("fh.run", "0");
    }
    static void exit(int code) {
        for (java.awt.Window w : java.awt.Window.getWindows()) w.dispose();
    }
    static long limit(long to) {
        try {
            if (limit == null) {
                limit = Class.forName("FhGuard").getDeclaredField("deadline");
                limit.setAccessible(true);
            }
            long old = limit.getLong(null);
            limit.setLong(null, to);
            return old;
        } catch (Throwable t) {
            return to;
        }
    }
    static void live(String s) {
        String t = System.getProperty("fh.live", "") + s;
        System.setProperty("fh.live", t.length() > 20000 ? t.substring(t.length() - 20000) : t);
    }
    protected void dispatchEvent(java.awt.AWTEvent e) {
        boolean later = !"1".equals(System.getProperty("fh.run"));
        java.io.PrintStream out = System.out;
        java.io.ByteArrayOutputStream text = new java.io.ByteArrayOutputStream();
        java.io.PrintStream mine = new java.io.PrintStream(text, true);
        if (later) System.setOut(mine);
        long old = limit(System.currentTimeMillis() + 4000);
        depth++;
        try {
            super.dispatchEvent(e);
        } catch (Throwable t) {
            String s = t.toString();
            if (s.startsWith("FhGuard")) s = t.getMessage();
            System.out.println("Exception in thread \\"AWT-EventQueue-0\\" " + s);
        } finally {
            depth--;
            limit(depth > 0 ? System.currentTimeMillis() + 4000 : old);
            if (later) {
                mine.flush();
                if (System.out == mine) System.setOut(out);
                if (text.size() > 0) live(text.toString());
            }
        }
    }
}`,kt=e=>/\b(JFrame|JPanel|JLabel|JButton|javax\.swing)\b/.test(e);function hn(e){if(!kt(e)||/\bclass\s+FhWindow\b/.test(e))return{src:e,extraFrom:null};let t=e.replace(/\bEXIT_ON_CLOSE\b/g,"DISPOSE_ON_CLOSE").replace(/\bSystem\s*\.\s*exit\s*\(/g,"FhWindow.exit(");const n=jt(t);n&&(t=t.slice(0,n.open+1)+" FhWindow.begin(); try {"+t.slice(n.open+1,n.close)+"} finally { FhWindow.end(); }"+t.slice(n.close));const s=e.split(`
`).length;return{src:t+`
`+dn,extraFrom:s+1}}const un="https://cjrtnc.leaningtech.com/4.2/loader.js",mt=`/app${new URL("/course_java/engine/",location.href).pathname}`;let Se=null,_e=null,Ct="idle",We=null,Le=Promise.resolve(),Fe={file:null,code:null,answer:null};const Ve=new Set,Pe=e=>{Ct=e,Ve.forEach(t=>t(e))};function mn(e){return Ve.add(e),e(Ct),()=>Ve.delete(e)}function pn(e){return window.cheerpjInit?Promise.resolve():new Promise((t,n)=>{const s=document.createElement("script");s.src=e,s.onload=t,s.onerror=n,document.head.appendChild(s)})}function Ze(){return We||(We=(async()=>{try{Pe("loading"),await pn(un),await window.cheerpjInit({version:17,status:"none"});const e=await window.cheerpjRunLibrary(`${mt}fhrunner.jar:${mt}ecj.jar`);_e=e,Se=await e.FhRunner,await Se.compile("Main.java","public class Main { public static void main(String[] a) { for (int i = 0; i < 2; i++) System.out.println(i); } }"),await Se.run("Main","",2e3),Pe("ready")}catch(e){console.error(e),Pe("failed")}})()),We}function Qe(e){const t=e.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,""),n=t.match(/public\s+(?:final\s+)?class\s+([A-Za-z_]\w*)/)||t.match(/\bclass\s+([A-Za-z_]\w*)/);return n?n[1]:null}const fn=e=>e.replace(/[\u0001\u0002]/g,"");async function gn(e,t,n,s,a){var u,x;if(await Ze(),!Se)return{stdout:"",error:{type:"RunnerError",msg:"Java could not start in this browser."},compileErrors:[]};const l=Qe(e),r=a||l;if(!l)return{stdout:"",className:l,error:{type:"NoClass",msg:"No class found"},compileErrors:[]};s==null||s("compiling");const d=l+".java",g=cn(e),p=hn(g.src),b=an(p.src,{wrapMain:!kt(e)}),k=b.src,C=g.extraFrom||p.extraFrom||b.extraFrom,w=Fe.file===d&&Fe.code===k?Fe.answer:await Se.compile(d,k);if(Fe={file:d,code:k,answer:w},w.startsWith("ERR")){let v=w.split(`
`).slice(1).filter(Boolean).map(F=>{const[M,J,...R]=F.split("|");return{line:+M||null,pos:+J,msg:R.join("|")}});return C&&v.some(F=>!F.line||F.line<C)&&(v=v.filter(F=>!F.line||F.line<C)),{stdout:"",className:l,error:{type:"CompileError",line:(u=v[0])==null?void 0:u.line,msg:(x=v[0])==null?void 0:x.msg},compileErrors:v}}s==null||s("running");const I=t.length?t.join(`
`)+`
`:"",B=await Se.run(r,I,n),P=B.indexOf(`
`),f=B.slice(0,P),E=B.slice(P+1),[S,...j]=f.split(" "),y={NEEDS_INPUT:"NeedsInput",TIMEOUT:"Timeout",TOO_MUCH_OUTPUT:"TooMuchOutput"};let i=null;S==="EXCEPTION"?i={type:j[0].split(".").pop(),line:+j[1]>0?+j[1]:null,msg:"",full:j[0]}:S==="RUNNER"?i={type:j[0]==="no"?"NoMain":"RunnerError",msg:j.join(" ")}:y[S]&&(i={type:y[S],msg:""});const o=S==="EXCEPTION"?E.replace(/Exception in thread "main"[\s\S]*$/,""):E,m=S==="EXCEPTION"?(E.match(/Exception in thread "main"[\s\S]*$/)||[""])[0]:"";return{stdout:fn(o),trace:m,className:l,error:i,compileErrors:[]}}function Te(e,{inputs:t=[],timeoutMs:n=4e3,onPhase:s,mainClass:a}={}){const l=Le.then(()=>gn(e,t,n,s,a));return Le=l.catch(()=>{}),l}function bn(){const e=Le.then(async()=>_e&&await(await _e.java.lang.System).getProperty("fh.live")||"");return Le=e.catch(()=>{}),e.catch(()=>"")}const Ye=(e,t)=>t?(e.split(`
`)[t-1]||"").trim():"",pt={printf:["System.out.printf",'Java has printf too, but it belongs to System.out: System.out.printf("%d\\n", n);  For a simple line, System.out.println(...) is easier.',"C"],puts:["System.out.println","Java's version of puts is System.out.println(...).","C"],scanf:["a Scanner","Java reads typed input with a Scanner: sc.nextInt() for a whole number, sc.nextLine() for a line of text. No & and no %d.","C"],strlen:[".length()","In Java a String knows its own length: name.length().","C"],NULL:["null",`Java's "nothing" value is null, in lowercase.`,"C"],malloc:["new","Java makes objects with new and frees them for you (the garbage collector). No malloc, no free.","C"],free:["nothing","Java frees memory for you — the garbage collector does it. Just delete this line.","C"]},ft={True:["true","Java's booleans are lowercase: true and false."],False:["false","Java's booleans are lowercase: true and false."],None:["null",`Java's "nothing" value is null.`],print:["System.out.println","In Java, printing is System.out.println(...) — or System.out.print(...) to stay on the same line."],input:["a Scanner","Java reads typed input with a Scanner: sc.nextLine() for text, sc.nextInt() for a whole number."],len:[".length()","In Java a String knows its own length: name.length()."],str:["String","Java's text type is String (capital S)."],elif:["else if","Java writes else if as two words."]},Je={string:"String",scanner:"Scanner",system:"System",integer:"Integer",math:"Math"},ze={bool:"boolean",unsigned:"int",FILE:"a Scanner / File",struct:"a class"},gt=e=>pt[e]?[...pt[e]]:ft[e]?[...ft[e],"Python"]:null;function yn(e,t=""){const n=e.msg||"",s=e.line,a=Ye(t,s),l=(d,g,p)=>({title:d,body:g,tip:p,line:s,src:a,raw:n});let r;if(/^Syntax error, insert ";"/.test(n))return l("Missing semicolon ;","Every Java statement ends with a semicolon — it is Java's full stop. Java noticed it was missing at the end of this line.","Put ; at the end of the statement.");if(r=n.match(/^Syntax error, insert "}" to complete/))return l("A { has no matching }","Every { needs a } that closes it. One block (a class, a method, an if or a loop) was opened but never closed.","Count your braces. Indenting each block makes the missing } easy to spot.");if(/^Syntax error, insert "\)"/.test(n))return l("A ( has no matching )","Brackets come in pairs. Java reached the end of the statement before the ) that closes it.","Check the brackets on this line pair up.");if(/String literal is not properly closed/.test(n))return l('A string is missing its closing "','Text in Java goes between two double quotes. This one starts with " but never ends.','Add the closing " before the bracket.');if(/Invalid character constant/.test(n))return l('Text needs "double quotes"',"Same as in C: single quotes hold exactly ONE character (a char, like 'A'); text (a String) needs double quotes.",`Write "hello", not 'hello'.`);if(r=n.match(/^(\w+) cannot be resolved to a variable/)){const d=r[1],g=gt(d);if(g)return l(`"${d}" is ${g[2]}, not Java`,g[1],`Use ${g[0]}.`);const b=[...t.matchAll(/\b(?:int|double|String|boolean|char|long|float|var|Scanner)\s+([A-Za-z_]\w*)/g)].map(k=>k[1]).find(k=>k.toLowerCase()===d.toLowerCase());return b?l(`"${d}" is not "${b}"`,`Java is case-sensitive: ${d} and ${b} are different names.`,`Write ${b}.`):l(`Java doesn't know "${d}"`,`A variable must be declared — given a type — before it is used, e.g.  int ${d} = 0;  Is it spelt the same everywhere? Was it declared inside a different { } block?`,`Declare ${d} (with its type) before this line, or fix the spelling.`)}if(r=n.match(/^([\w.]+) cannot be resolved to a type/)){const d=r[1];if(d==="Scanner")return l("Java can't find Scanner","Scanner lives in the package java.util. Java only knows classes from java.lang (String, System, Math…) without being told where to look.","Add  import java.util.Scanner;  as the very first line.");if(ze[d])return l(`"${d}" is C, not Java`,d==="bool"?"Java's true/false type is spelt boolean.":`Java has no ${d}. Use ${ze[d]}.`,`Use ${ze[d]}.`);const g=d.split(".")[0];return Je[g]?l(`"${g}" needs a capital letter`,`Class names in Java start with a capital: ${Je[g]}. Java is case-sensitive.`,`Write ${Je[g]}.`):l(`Java doesn't know the type "${d}"`,"Is it spelt right, with the right capitals? If it comes from a library, it needs an import line at the top.","Check the spelling, or add the import.")}if(r=n.match(/^The method (\w+)\((.*)\) is undefined for the type (\w+)/)){const[,d,,g]=r;if(g==="PrintStream")return l(`System.out has no method "${d}"`,"System.out knows print, println and printf.",'Check the spelling: println is p-r-i-n-t-l-n ("print line").');const p=gt(d);return p?l(`"${d}( )" is ${p[2]}, not Java`,p[1],`Use ${p[0]}.`):l(`There is no method "${d}" here`,`Java looked for a method called ${d} in ${g} and found none. Check the spelling and the capitals.`,"Fix the method name.")}if(r=n.match(/^Type mismatch: cannot convert from (\S+) to (\S+)/)){const[,d,g]=r;return d==="int"&&g==="boolean"?l("= is not ==","A single = stores a value. To compare, Java needs ==. An if needs a true/false question.","Use == to compare."):d==="String"&&g==="int"?l("Text is not a number",'Java will not quietly turn text into a number. "5" (in quotes) is text; 5 is a number.',"Remove the quotes, or convert with Integer.parseInt(text) — or read it with sc.nextInt()."):d==="double"&&g==="int"?l("A decimal won't fit in an int","An int holds whole numbers only. Java refuses to throw away the decimal part silently.","Make the variable a double, or convert on purpose: (int) value."):l(`A ${d} can't go into a ${g}`,`Every variable in Java has a fixed type. This value is a ${d}, but the place it's going expects a ${g}.`,"Change the variable's type, or convert the value.")}if(/\bclass\s+\w+\s+(extend|extent|extents|inherits)\s+\w+/.test(a||""))return l("extends needs its s","Java's inheritance keyword is spelled exactly extends.","Write  class Child extends Parent {");if(r=n.match(/^The local variable (\w+) may not have been initialized/)){const d=t.match(new RegExp(`\\b([A-Z]\\w*)\\s+${r[1]}\\s*;`));return d&&d[1]!=="String"?l(`${r[1]} points to no object`,`${d[1]} ${r[1]}; only makes a label. No ${d[1]} object exists until new builds one.`,`Write  ${d[1]} ${r[1]} = new ${d[1]}();`):l(`${r[1]} has no value yet`,`Java insists that a variable gets a value before it is read. On some path through your code, ${r[1]} is used before anything is stored in it.`,`Give it a starting value, e.g.  int ${r[1]} = 0;`)}return(r=n.match(/^(\w+) cannot be resolved or is not a field/))&&r[1]==="length"?l("length( ) needs brackets for a String","For a String, length is a method: name.length(). (Arrays are different: arr.length, no brackets.)","Write .length()"):(r=n.match(/^The public type (\w+) must be defined in its own file/))?l("Class name and file name must match",`In Java a public class called ${r[1]} must live in ${r[1]}.java.`,"Keep one public class per program."):/^This method must return a result of type/.test(n)?l("Some path doesn't return","The method promises to return a value, but on at least one path (e.g. when the if is false) it reaches the end without a return.","Add a return for every path — often at the end of the method."):/^Unhandled exception type/.test(n)?l("A checked exception is not dealt with",`This line can throw ${n.replace(/^Unhandled exception type\s*/,"")}, and Java wants your program to say what happens then.`,"Put the line in try { ... } catch (...) { ... }, or add throws to the method's header (Lesson 10.5)."):/^Unreachable code/.test(n)?l("This line can never run","It comes after a return, break or endless loop, so Java can never reach it — and Java treats that as a mistake.","Move or remove the line."):/Syntax error on token "#"/.test(n)||/^\s*#\s*include/.test(a)?l("#include is C, not Java","Java has no preprocessor. Classes from java.lang (System, String, Math) need nothing; others are brought in with import, e.g.  import java.util.Scanner;","Delete the #include line."):l("Java can't compile this yet",n,"Read the line Java points to, and the one just above it.")}const wn={InputMismatchException:["The input wasn't the kind Scanner expected",`sc.nextInt() wants a whole number, but what was typed (e.g. "seventy", or 7.5) isn't one. The program stops.`,"Type a whole number — or read the line as text and check it."],ArrayIndexOutOfBoundsException:["Index outside the array","An array of length n has indexes 0 to n-1. The program asked for one that doesn't exist — often n itself.","Check the loop condition: i < arr.length, not i <= arr.length."],StringIndexOutOfBoundsException:["Position outside the String","A String of length n has positions 0 to n-1.","Check the index you pass to charAt / substring."],ArithmeticException:["Division by zero","Whole-number division by 0 has no answer, so Java stops the program.","Check the divisor isn't 0 before dividing."],NullPointerException:["Using something that is null","A variable that should hold an object holds null (nothing), and the program tried to use it.","Find which variable is null and give it a real object first."],FileNotFoundException:["The file isn't there","The program tried to open a file that doesn't exist (or a folder in its path doesn't).","Check the file's name letter by letter, and that the file is written before it is read."],NotSerializableException:["This object can't be saved","writeObject met an object whose class does not say implements Serializable. Every object inside the one you save needs it too.","Add implements Serializable to the class named in the message."],EOFException:["The file ended too early","The program tried to read one more object than the file holds.","Read exactly as many objects as you wrote, or save one ArrayList that holds them all."],InvalidClassException:["The class has changed","The file was written by a different version of this class.","Use the same serialVersionUID, or write the file again."],CloneNotSupportedException:["This class can't be cloned","super.clone() works only for a class that says implements Cloneable.","Add implements Cloneable to the class."],ClassCastException:["That object is another type","A cast such as (String) says what the object really is. This object is something else.","Check what was put in. With generics, such as ArrayList<String>, the compiler checks it for you."],ClassNotFoundException:["No class with that name","Class.forName(...) or readObject() needs a class that isn't in this program.","Check the class name, capital letters too."],NoSuchMethodException:["No method with that name","The class has no public method with this name and these parameter types.",'Check the spelling, and give the parameter types too: getMethod("add", int.class).'],NoSuchFieldException:["No field with that name","The class does not declare a field with this name.","Check the spelling, and use getDeclaredField for a private field."],IllegalAccessException:["That member is private","Reflection found the member, but private still counts.","Call setAccessible(true) on the field or method first."],InvocationTargetException:["The method you called has failed","invoke() found and ran the method, and the method itself threw an exception.","Look inside that method: getCause() gives its exception."],NumberFormatException:["That text isn't a number","Integer.parseInt(...) was given text it can't read as a whole number.","Check what is being converted."],StackOverflowError:["The method keeps calling itself","Each call waits for the next one, forever, until Java runs out of room.","Make sure the recursion has a base case that stops it."],Timeout:["Your program ran too long","It was stopped after a few seconds — usually a loop whose condition never becomes false.","Check that something inside the loop changes the condition (i++, reading new input…)."],TooMuchOutput:["Your program printed too much","It was stopped after 20,000 characters — almost always a loop that never ends.","Check the loop's condition and its update."],NoMain:["Java can't find main","Java starts a program at  public static void main(String[] args)  inside the class.","Check that line is spelt exactly."],NoClass:["There's no class yet","Every Java program lives inside a class:  public class Main { ... }","Wrap your code in a class with a main method."]};function vn(e,t=""){const n=wn[e.type];return n?{title:n[0],body:n[1],tip:n[2],line:e.line,src:Ye(t,e.line)}:{title:`${e.type}`,body:"The program stopped with this exception.",tip:"Read what the program was doing just before it stopped.",line:e.line,src:Ye(t,e.line)}}function Ge(e,t=""){return e?e.type==="CompileError"?yn(e,t):vn(e,t):null}const fe=e=>e.replace(/\r/g,"").split(`
`).map(t=>t.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,"");function bt(e,t){const n=fe(e),s=fe(t);if(n===s)return null;if(n==="")return"Your program printed nothing. Did you use System.out.println( )?";if(n.toLowerCase()===s.toLowerCase())return"So close — the letters match but the capitals don't. Output must match exactly.";if(n.replace(/\s+/g,"")===s.replace(/\s+/g,""))return"The characters are right but the spacing differs — check spaces, and print vs println.";const a=n.split(`
`),l=s.split(`
`),r=l.findIndex((d,g)=>d!==a[g]);return r===-1?`Your output has ${a.length} lines; the expected output has ${l.length}. Each println makes one line.`:`Line ${r+1} differs. Expected "${l[r]}" but got "${a[r]??"(nothing)"}".`}const et=560,tt=380;let ue=null,Ue=null;const qe=new Set,Tt=()=>qe.forEach(e=>e());function xn(e){return qe.add(e),()=>qe.delete(e)}const Ot=e=>!!(ue&&e&&ue.parentNode===e);function It(){let e=document.getElementById("fh-lab-display-holder");return e||(e=document.createElement("div"),e.id="fh-lab-display-holder",e.style.cssText=`position:fixed;left:-10000px;top:0;width:${et}px;height:${tt}px;overflow:hidden;`,document.body.appendChild(e)),e}function nt(){return Ue||(Ue=(async()=>{await Ze(),ue=document.createElement("div"),ue.className="fh-lab-display",ue.style.cssText=`width:${et}px;height:${tt}px;`,It().appendChild(ue),window.cheerpjCreateDisplay(-1,-1,ue)})()),Ue}async function Sn(e){await nt(),e&&e.isConnected&&ue.parentNode!==e&&(e.appendChild(ue),Tt())}function En(e){Ot(e)&&(It().appendChild(ue),Tt())}const jn=`class FhT {
    static class Stop extends RuntimeException {
        Stop(String m) { super(m); }
    }
    static javax.swing.JFrame window() {
        for (int t = 0; t < 40; t++) {
            java.awt.Window[] all = java.awt.Window.getWindows();
            for (int i = all.length - 1; i >= 0; i--)
                if (all[i] instanceof javax.swing.JFrame && all[i].isShowing()) return (javax.swing.JFrame) all[i];
            try { Thread.sleep(25); } catch (InterruptedException e) { }
        }
        throw new Stop("No window is open");
    }
    static int count(java.awt.Container c, Class<?> k) {
        int n = 0;
        for (java.awt.Component x : c.getComponents()) {
            if (k.isInstance(x)) n++;
            if (x instanceof java.awt.Container && !(x instanceof javax.swing.JComboBox)) n += count((java.awt.Container) x, k);
        }
        return n;
    }
    static java.awt.Component walk(java.awt.Container c, Class<?> k, int[] n) {
        for (java.awt.Component x : c.getComponents()) {
            if (k.isInstance(x) && --n[0] == 0) return x;
            if (x instanceof java.awt.Container && !(x instanceof javax.swing.JComboBox)) {
                java.awt.Component r = walk((java.awt.Container) x, k, n);
                if (r != null) return r;
            }
        }
        return null;
    }
    static <T extends java.awt.Component> T find(javax.swing.JFrame f, Class<T> k, int nth) {
        java.awt.Component r = walk(f.getContentPane(), k, new int[] { nth });
        if (r == null) throw new Stop("The window has no " + k.getSimpleName() + (nth > 1 ? " number " + nth : ""));
        return k.cast(r);
    }
    static javax.swing.JButton button(javax.swing.JFrame f, String text) {
        for (int i = 1; i <= count(f.getContentPane(), javax.swing.JButton.class); i++) {
            javax.swing.JButton b = find(f, javax.swing.JButton.class, i);
            if (text.equals(b.getText())) return b;
        }
        throw new Stop("The window has no button " + text);
    }
    static String kind(Object x) {
        for (Class<?> k = x.getClass(); k != null; k = k.getSuperclass())
            if (k.getName().startsWith("javax.swing.") && !k.isAnonymousClass()) return k.getSimpleName();
        return x.getClass().getSimpleName();
    }
    static String text(java.awt.Component x) {
        String t = x instanceof javax.swing.JLabel ? ((javax.swing.JLabel) x).getText()
            : x instanceof javax.swing.AbstractButton ? ((javax.swing.AbstractButton) x).getText()
            : x instanceof javax.swing.text.JTextComponent ? ((javax.swing.text.JTextComponent) x).getText() : null;
        return kind(x) + (t == null ? "" : " [" + t + "]");
    }
    static String layout(java.awt.Container c) {
        java.awt.LayoutManager m = c.getLayout();
        if (m == null) return "no layout";
        if (m instanceof java.awt.GridLayout) return "GridLayout " + ((java.awt.GridLayout) m).getRows() + " x " + ((java.awt.GridLayout) m).getColumns();
        if (m instanceof java.awt.BorderLayout) return "BorderLayout";
        if (m instanceof java.awt.FlowLayout) return "FlowLayout";
        return m.getClass().getSimpleName();
    }
    static void describe(java.awt.Container c, String pad) {
        System.out.println(pad + layout(c));
        for (java.awt.Component x : c.getComponents()) {
            Object where = c.getLayout() instanceof java.awt.BorderLayout ? ((java.awt.BorderLayout) c.getLayout()).getConstraints(x) : null;
            System.out.println(pad + "  " + (where == null ? "" : where.toString().toUpperCase() + ": ") + text(x));
            if (x instanceof javax.swing.JPanel && ((javax.swing.JPanel) x).getComponentCount() > 0) describe((javax.swing.JPanel) x, pad + "    ");
        }
    }
    static String colour(java.awt.Color c) {
        if (c == null) return "none";
        Object[][] names = { { java.awt.Color.BLACK, "black" }, { java.awt.Color.WHITE, "white" }, { java.awt.Color.RED, "red" }, { java.awt.Color.GREEN, "green" },
            { java.awt.Color.BLUE, "blue" }, { java.awt.Color.YELLOW, "yellow" }, { java.awt.Color.ORANGE, "orange" }, { java.awt.Color.PINK, "pink" },
            { java.awt.Color.MAGENTA, "magenta" }, { java.awt.Color.CYAN, "cyan" }, { java.awt.Color.GRAY, "gray" }, { java.awt.Color.LIGHT_GRAY, "light gray" }, { java.awt.Color.DARK_GRAY, "dark gray" } };
        for (Object[] n : names) if (((java.awt.Color) n[0]).getRGB() == c.getRGB()) return (String) n[1];
        return c.getRed() + "," + c.getGreen() + "," + c.getBlue();
    }
    static String font(java.awt.Font f) {
        return f.getName() + (f.isBold() ? " bold" : "") + (f.isItalic() ? " italic" : "") + (f.isPlain() ? " plain" : "") + " " + f.getSize();
    }
    static java.awt.image.BufferedImage shot(java.awt.Component c) {
        if (c.getWidth() == 0) c.setSize(400, 300);
        java.awt.image.BufferedImage im = new java.awt.image.BufferedImage(c.getWidth(), c.getHeight(), java.awt.image.BufferedImage.TYPE_INT_RGB);
        java.awt.Graphics g = im.getGraphics();
        c.paint(g);
        g.dispose();
        return im;
    }
    static String pixel(java.awt.Component c, int x, int y) {
        java.awt.image.BufferedImage im = shot(c);
        if (x < 0 || y < 0 || x >= im.getWidth() || y >= im.getHeight()) return "outside";
        return colour(new java.awt.Color(im.getRGB(x, y)));
    }
    static void mouse(java.awt.Component c, int id, int x, int y) {
        c.dispatchEvent(new java.awt.event.MouseEvent(c, id, System.currentTimeMillis(), java.awt.event.InputEvent.BUTTON1_DOWN_MASK, x, y, 1, false, java.awt.event.MouseEvent.BUTTON1));
    }
    static void click(java.awt.Component c, int x, int y) {
        mouse(c, java.awt.event.MouseEvent.MOUSE_PRESSED, x, y);
        mouse(c, java.awt.event.MouseEvent.MOUSE_RELEASED, x, y);
        mouse(c, java.awt.event.MouseEvent.MOUSE_CLICKED, x, y);
    }
    static void key(java.awt.Component c, int code) {
        for (java.awt.event.KeyListener k : c.getKeyListeners()) {
            k.keyPressed(new java.awt.event.KeyEvent(c, java.awt.event.KeyEvent.KEY_PRESSED, System.currentTimeMillis(), 0, code, java.awt.event.KeyEvent.CHAR_UNDEFINED));
            k.keyReleased(new java.awt.event.KeyEvent(c, java.awt.event.KeyEvent.KEY_RELEASED, System.currentTimeMillis(), 0, code, java.awt.event.KeyEvent.CHAR_UNDEFINED));
        }
    }
}`;function kn(e,t){const n=Qe(e),s=e.lastIndexOf("}");if(!n||s<0)return null;const a=e.slice(0,s),l=a.split(`
`).length+1;return{src:`${a}
public static class FhCheck {
${t}
}
${e.slice(s)}${/\bFhT\./.test(t)?`
${jn}`:""}`,extraFrom:l,mainClass:`${n}$FhCheck`}}const Cn=(e,t)=>`static void look() throws Exception {
${/^\s*\/\/no main/.test(t)?"":`${Qe(e)}.main(new String[0]);
javax.swing.JFrame f = FhT.window();`}
${t}
}
public static void main(String[] args) throws Exception {
FhWindow.begin();
try {
look();
} catch (FhT.Stop s) {
System.out.println(s.getMessage());
} finally {
FhWindow.end();
}
}`;async function Ft(e,{inputs:t=[],timeoutMs:n=6e3,checkClass:s,look:a,gui:l,onPhase:r}={}){var C,L,w;l&&await nt();const d=a?Cn(e,a):s;let g=e,p=null,b;if(d){const I=kn(e,d);I&&({src:g,extraFrom:p,mainClass:b}=I)}const k=await Te(g,{inputs:t,timeoutMs:n,onPhase:r,mainClass:b});if(((C=k.error)==null?void 0:C.type)==="CompileError"&&p){const I=k.compileErrors.filter(P=>!P.line||P.line<p),B=k.compileErrors.filter(P=>P.line&&P.line>=p);return!I.length&&B.length?{...k,error:{type:"HarnessError",msg:B[0].msg},compileErrors:[],harnessErrors:B}:{...k,compileErrors:I,error:{...k.error,line:(L=I[0])==null?void 0:L.line,msg:(w=I[0])==null?void 0:w.msg},harnessErrors:B}}return k}const Tn=e=>e.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"");function On(e,t){var d;const n=fe(t).split(`
`),s=fe(e.expect).split(`
`),a=s.findIndex((g,p)=>g!==n[p]),l=(d=e.inputs)!=null&&d.length?`when the user types ${e.inputs.map(g=>`"${g}"`).join(", ")}`:"with different values",r=a>=0?` Expected "${s[a]}" but got "${n[a]??"(nothing)"}".`:"";return`Works for the example, but not ${l}.${r} ${e.why||"Check edge cases — or is something hard-coded?"}`}const In=e=>{var t;return((t=e.error)==null?void 0:t.type)==="CompileError"?"":e.error?e.trace||`Exception in thread "main" java.lang.${e.error.type}`:""};async function Fn(e,t,n){e.gui&&await nt();const s=await Te(e.code,{inputs:e.inputs||[],timeoutMs:e.timeoutMs||4e3,onPhase:n}),a=In(s),l=fe(s.stdout+(a?`${s.stdout&&!s.stdout.endsWith(`
`)?`
`:""}${a.split(`
`)[0]}`:"")),r=fe(t||"");if(r===l)return{ok:!0,items:[{ok:!0,label:"Prediction"}],coach:null,first:s,errors:[]};const d=l.split(`
`),g=r?r.split(`
`):[],p=d.findIndex((L,w)=>L!==g[w]),b=L=>L===1?"Line 1 is":`Lines 1–${L} are`,k=L=>L.replace(/\s+/g," ").trim();let C;return r?p===-1?C=`Your first ${d.length} line${d.length>1?"s are":" is"} right, but Java stops there — you predicted ${g.length} lines.`:g[p]===void 0?C=`${b(p)} right, but Java prints more: ${d.length} lines in all.`:k(g[p])===k(d[p])?C=`Line ${p+1} has the right values but the wrong spacing.`:C=`Line ${p+1} isn't what Java prints.${p>0?` (${b(p)} right.)`:""} Java prints ${d.length} line${d.length>1?"s":""} in all.`:C="Type the output you predict — every line, exactly as Java would print it.",{ok:!1,items:[{ok:!1,label:"Prediction",msg:C}],coach:null,first:null,errors:[]}}function Ln(e,t){const n=Tn(t),s=[];return(e.requires||[]).forEach(a=>{a.re.test(n)||s.push(a.msg)}),(e.forbids||[]).forEach(a=>{a.re.test(n)&&s.push(a.msg)}),s}async function An(e,t,{onPhase:n}={}){var p,b,k,C;if(e.kind==="predict")return Fn(e,t,n);const s=(p=e.tests)!=null&&p.length?e.tests:[{inputs:[]}],a=[],l=[];let r=null,d=null,g=!1;for(let L=0;L<s.length;L++){const w=s[L];if(w.hidden&&g)continue;const I=w.setup||e.setup;I&&await Te(I.code,{inputs:I.inputs||[],timeoutMs:6e3});const B=await Ft(t,{inputs:w.inputs||[],timeoutMs:e.timeoutMs||(e.gui?2e4:4e3),onPhase:n,gui:e.gui,look:w.look,checkClass:w.checkClass});L===0&&(r=w.look&&!B.error?{...B,looked:!0}:B);const P=w.label||(w.hidden?`Hidden test ${L+1}`:s.length>1?`Test ${L+1}`:"Output");if(((b=B.error)==null?void 0:b.type)==="CompileError"){l.push("CompileError"),d=Ge(B.error,t);const E=B.compileErrors.length;a.push({ok:!1,label:"Compiles",msg:`Java found ${E} problem${E>1?"s":""} before running anything.`});break}if(((k=B.error)==null?void 0:k.type)==="HarnessError"){a.push({ok:!1,label:P,msg:`The checker could not use your program (${B.error.msg}). Keep the class, field and method names the task gives you.`}),g||(g=!w.hidden);continue}if(((C=B.error)==null?void 0:C.type)==="NeedsInput"){const E=(w.inputs||[]).length;a.push({ok:!1,label:P,msg:`Your program asked for more input than the test types in (${E} line${E===1?"":"s"}). Does it read the same things the task says?`}),g||(g=!w.hidden);continue}if(B.error){l.push(B.error.type),d=Ge(B.error,t),a.push({ok:!1,label:P,msg:`Stopped with ${B.error.type}.${w.hidden&&w.why?" "+w.why:""}`});break}let f=null;w.expect!==void 0&&fe(B.stdout)!==fe(w.expect)&&(f=w.look?`${w.why?w.why+" ":""}${bt(B.stdout,w.expect)}`:w.hidden?On(w,B.stdout):bt(B.stdout,w.expect)),!f&&w.check&&(f=w.check(B.stdout,B,t)),a.push({ok:!f,label:P,msg:f}),f&&!w.hidden&&(g=!0)}if(Ln(e,t).forEach(L=>a.push({ok:!1,label:"Rule",msg:L})),e.validate&&r&&!r.error){const L=e.validate(t,r);L&&a.push({ok:!1,label:"Rule",msg:L})}return{ok:a.length>0&&a.every(L=>L.ok),items:a,coach:d,first:r,errors:l}}const yt=500;function Bn(e){const t=A.useRef(null),[n,s]=A.useState(!1),[a,l]=A.useState(""),[r,d]=A.useState(!1);A.useEffect(()=>{if(!e)return;const b=t.current,k=xn(()=>s(Ot(b)));return()=>{k(),En(b)}},[e]),A.useEffect(()=>{if(!e||!n||!r)return;let b=!0,k=null;const C=async()=>{if(document.visibilityState==="visible"){const L=await bn();b&&l(L)}b&&(k=setTimeout(C,yt))};return k=setTimeout(C,yt),()=>{b=!1,clearTimeout(k)}},[e,n,r]);const g=A.useCallback(async()=>{e&&await Sn(t.current)},[e]),p=A.useCallback(b=>{l(""),d(b)},[]);return{slot:t,here:n,live:a,show:g,watch:p}}function Rn({win:e}){return c.jsxs("div",{style:{marginTop:12},children:[c.jsx("div",{style:{fontFamily:pe,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:"YOUR WINDOW (PRESS ▶ RUN, THEN USE IT HERE)"}),c.jsxs("div",{style:{border:`1.5px solid ${h.borderStrong}`,borderRadius:10,overflowX:"auto",overflowY:"hidden",background:"#eee",maxWidth:et+3,height:e.here?tt+16:"auto"},children:[!e.here&&c.jsx("div",{style:{padding:"16px 14px",fontSize:13.5,color:h.slate},children:"🪟 Your window opens here. The first window takes several seconds."}),c.jsx("div",{ref:e.slot,"data-java-window":!0})]})]})}function qn({title:e,width:t=300,height:n,children:s,caption:a,style:l}){return c.jsxs("figure",{style:{margin:0,maxWidth:"100%"},children:[c.jsxs("div",{style:{width:t,maxWidth:"100%",border:"1px solid #555",background:"#eee",boxShadow:"0 3px 10px rgba(22,41,74,.18)",fontFamily:"Arial, Helvetica, sans-serif",color:"#222"},children:[c.jsxs("div",{style:{background:"#5B9BD5",color:"#fff",fontSize:13,padding:"3px 6px",display:"flex",justifyContent:"space-between"},children:[c.jsx("span",{children:e}),c.jsx("span",{"aria-hidden":"true",children:"□ ×"})]}),c.jsx("div",{style:{height:n,position:"relative",overflow:"hidden",...l},children:s})]}),a&&c.jsx("figcaption",{style:{fontSize:12.5,color:h.muted,marginTop:4},children:a})]})}const Dn={background:"linear-gradient(#fff, #C9DBEE)",border:"1px solid #7A8A99",fontSize:13,fontWeight:700,color:"#333",padding:"4px 14px",fontFamily:"Arial, Helvetica, sans-serif",textAlign:"center"},Xn=({children:e,style:t,...n})=>c.jsx("div",{style:{...Dn,...t},...n,children:e});function Lt({style:e}){return c.jsx("div",{style:{fontSize:13.5,fontWeight:700,color:h.green,...e},children:"✓ Your program is saved."})}function Nn({prog:e,passed:t,where:n="lesson"}){if(!e.available)return null;if(t)return e.accountSolved?c.jsx(Lt,{style:{marginTop:10}}):null;const{code:s,saved:a,status:l,starter:r}=e,d=l==="saving"?"Saving…":l==="error"?"Could not save just now. Your work is still on this computer: please try again in a minute.":l==="expired"?"Your sign-in has expired. Sign in again, then press Resume later.":a&&a.code===s?Dt(a.at):a||s!==r?"Changes not saved yet":"",g=l==="error"||l==="expired";return c.jsxs("div",{style:{marginTop:12,display:"flex",gap:12,alignItems:"flex-start",flexWrap:"wrap",background:me(h.blue,"0C"),border:`1px solid ${me(h.blue,"33")}`,borderRadius:10,padding:"10px 12px"},children:[c.jsx("button",{onClick:e.resume,disabled:l==="saving",style:{flex:"0 0 auto",padding:"9px 16px",borderRadius:8,border:`1.5px solid ${h.blue}`,background:h.card,color:h.blue,fontWeight:700,fontSize:14,cursor:l==="saving"?"wait":"pointer",fontFamily:"inherit"},children:"🔖 Resume later"}),c.jsxs("div",{style:{flex:"1 1 240px",minWidth:0},children:[c.jsxs("div",{style:{fontSize:13,color:h.slate,lineHeight:1.55},children:["Out of time, or stuck on an error? Resume later keeps this unfinished program in your account, just as it is now. Open this ",n," again on any computer, look for the error, and carry on from where you stopped."]}),d&&c.jsx("div",{role:"status",style:{marginTop:4,fontSize:12.5,fontWeight:700,color:g?h.red:l==="saving"?h.muted:a&&a.code===s?h.green:h.bronze},children:d})]})]})}const $n=e=>{var t;return((t=e==null?void 0:e.error)==null?void 0:t.type)==="NeedsInput"?{...e,error:null,waiting:!0}:e},Mn=(e,t)=>({...e,stdout:((e==null?void 0:e.stdout)||"")+t+`
`,waiting:!1,pending:!0});function Wn({onSubmit:e}){const[t,n]=A.useState(""),s=A.useRef(null);return A.useEffect(()=>{var a;(a=s.current)==null||a.focus()},[]),c.jsx("input",{ref:s,value:t,onChange:a=>n(a.target.value),spellCheck:!1,autoComplete:"off","aria-label":"Type the input your program asks for, then press Enter",onKeyDown:a=>{a.key==="Enter"&&(a.preventDefault(),e(t))},style:{fontFamily:Z,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.55,color:h.termText,caretColor:h.termText,background:"rgba(255,255,255,.08)",border:"none",borderBottom:"1px dashed #8EA0BF",outline:"none",padding:"0 4px",margin:0,width:"min(100%, 28ch)",verticalAlign:"baseline"}})}function Pn(){return c.jsx("div",{style:{color:"#8EA0BF",fontFamily:Z,fontSize:12,marginTop:6},children:"⌨ Your program is waiting for input: type it above and press Enter."})}async function Jn(e){try{return await navigator.clipboard.writeText(e),!0}catch{}try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}const He={type:{label:"TYPE IT",color:h.blue,verb:"Type this program yourself, then run it."},typeGaps:{label:"TYPE IT",color:h.blue,verb:"Type the missing ✎ lines yourself, then run it."},write:{label:"WRITE IT",color:h.green,verb:"Write the program from scratch."},fix:{label:"FIX IT",color:h.red,verb:"This code is broken. Run it, read the error, fix it."},complete:{label:"COMPLETE IT",color:h.purple,verb:"Fill in the missing part."},modify:{label:"MODIFY IT",color:h.orange,verb:"Change the working program to do something new."},make:{label:"MAKE IT",color:h.amber,verb:"Your own program, start to finish."},predict:{label:"TRACE IT",color:h.teal,verb:"Don't run it — read it the way Java would, then type exactly what it prints."}};function zn({run:e,onInput:t,live:n}){var s,a,l,r;return e?c.jsxs(c.Fragment,{children:[(e.stdout||e.waiting)&&c.jsxs("pre",{style:{margin:0,fontFamily:Z,fontSize:13.5,lineHeight:1.55,whiteSpace:"pre-wrap",color:h.termText},children:[e.stdout,e.waiting&&t&&c.jsx(Wn,{onSubmit:t})]}),e.waiting&&t&&c.jsx(Pn,{}),n&&c.jsx("pre",{"data-live":!0,style:{margin:0,fontFamily:Z,fontSize:13.5,lineHeight:1.55,whiteSpace:"pre-wrap",color:h.termText},children:n}),!e.stdout&&!n&&e.gui&&!e.waiting&&!e.error&&c.jsx("div",{style:{color:"#8EA0BF",fontFamily:Z,fontSize:13},children:"(nothing printed: look at your window below)"}),!e.stdout&&!e.gui&&!e.waiting&&!e.error&&!((s=e.images)!=null&&s.length)&&!((a=e.html)!=null&&a.length)&&c.jsx("div",{style:{color:"#8EA0BF",fontFamily:Z,fontSize:13},children:"(the program ran but printed nothing)"}),(l=e.images)==null?void 0:l.map((d,g)=>c.jsx("img",{alt:`plot ${g+1}`,src:`data:image/png;base64,${d}`,style:{maxWidth:"100%",background:"#fff",borderRadius:6,marginTop:8}},g)),(r=e.html)==null?void 0:r.map((d,g)=>c.jsx("iframe",{title:`interactive chart ${g+1}`,srcDoc:d,sandbox:"allow-scripts",style:{width:"100%",height:420,border:0,background:"#fff",borderRadius:6,marginTop:8}},`h${g}`)),e.error&&c.jsx("pre",{style:{margin:e.stdout?"8px 0 0":0,fontFamily:Z,fontSize:13,whiteSpace:"pre-wrap",color:h.termErr},children:e.error.type==="CompileError"?e.compileErrors.map(d=>`${e.className}.java:${d.line}: error: ${d.msg}`).join(`
`):e.trace||`Exception in thread "main" ${e.error.type}${e.error.line?` (line ${e.error.line})`:""}`})]}):c.jsx("div",{style:{color:"#8EA0BF",fontFamily:Z,fontSize:13},children:"Output appears here when you press ▶ Run."})}function wt({c:e}){return c.jsxs("div",{style:{background:me(h.red,"10"),border:`1px solid ${me(h.red,"44")}`,borderRadius:10,padding:"12px 14px"},children:[c.jsxs("div",{style:{color:h.red,fontWeight:700,fontSize:14,marginBottom:4},children:["🩺 ",e.title]}),e.src&&c.jsxs("div",{style:{fontFamily:Z,fontSize:13,background:h.card,border:`1px solid ${h.border}`,borderRadius:6,padding:"4px 8px",margin:"6px 0",color:h.text},children:[c.jsxs("span",{style:{color:h.muted},children:["line ",e.line,": "]}),e.src]}),c.jsx("div",{style:{color:h.slate,fontSize:13.5,lineHeight:1.6},children:e.body}),e.tip&&c.jsxs("div",{style:{color:h.text,fontSize:13.5,marginTop:6},children:["👉 ",e.tip]})]})}const Un=6e4,Hn=10;let At=Date.now(),vt=null;typeof window<"u"&&["keydown","pointerdown","pointermove","wheel","touchstart","scroll"].forEach(e=>window.addEventListener(e,()=>{At=Date.now()},{passive:!0,capture:!0}));const xt=()=>({secs:0,checks:0,runs:0,errors:[],lastFail:"",hints:0,solution:!1}),Kn=e=>String(e??"").replace(/\s+/g," ").trim().slice(0,120);function _n({code:e,lines:t}){const n=new Set(t);return e.split(`
`).map((s,a)=>c.jsxs("div",{style:n.has(a+1)?{background:me(h.amber,"2E"),boxShadow:`inset 3px 0 0 ${h.amber}`,margin:"0 -12px",padding:"0 12px",fontWeight:600}:void 0,children:[s||" ",n.has(a+1)&&c.jsx("span",{style:{color:h.bronze,fontWeight:400},children:"   ✎"})]},a))}function Zn({spec:e,solved:t=!1,onPass:n,onReport:s,storageKey:a,unitId:l,exam:r}){var X,ae,V,be,re,it,at,ot,st;const d=(e.kind==="type"&&((X=e.typeLines)!=null&&X.length)?He.typeGaps:He[e.kind])||He.write,g=A.useMemo(()=>Wt(e),[e]),p=Nt({unitId:r?"":l||"lesson",progId:e.id,starter:g,solved:t,oldKey:`fh-code:${a||e.id}`}),{code:b,setCode:k}=r||p,[C,L]=A.useState("idle"),[w,I]=A.useState(null),[B,P]=A.useState(""),[f,E]=A.useState(null),[S,j]=A.useState(null),[y,i]=A.useState(0),[o,m]=A.useState((r==null?void 0:r.hints)||0),[u,x]=A.useState(!1),v=Rt(),[F,M]=A.useState(""),J=async()=>{const W=await Jn(e.solution);M(W?"Copied ✓":"Copy did not work: select the code and press Ctrl+C"),setTimeout(()=>M(""),2500)},[R,H]=A.useState(t),q=A.useRef([]),ee=A.useRef(0),O=A.useRef({}),T=A.useRef(xt()),z=A.useRef(t),U=A.useRef(s);U.current=s,A.useEffect(()=>{var W;T.current.hints=Math.max(T.current.hints,o),(W=r==null?void 0:r.onHints)==null||W.call(r,o)},[o]),A.useEffect(()=>{u&&(T.current.solution=!0)},[u]),A.useEffect(()=>{const W=setInterval(()=>{!z.current&&vt===O.current&&document.visibilityState==="visible"&&Date.now()-At<Un&&(T.current.secs+=1)},1e3),K=()=>{var ke;const le=T.current;z.current||le.secs<Hn&&!le.checks&&!le.runs||((ke=U.current)==null||ke.call(U,{...le,errors:[...new Set(le.errors)].slice(0,8),solved:!1}),T.current={...xt(),hints:le.hints,solution:le.solution})},oe=()=>{document.visibilityState==="hidden"&&K()};return document.addEventListener("visibilitychange",oe),window.addEventListener("pagehide",K),()=>{clearInterval(W),document.removeEventListener("visibilitychange",oe),window.removeEventListener("pagehide",K),K()}},[]);const Q=()=>{vt=O.current};A.useEffect(()=>(Ze(),mn(L)),[]),A.useEffect(()=>{H(W=>W||t),t&&(z.current=!0)},[t]);const D=e.tests||[],ne=((ae=D[0])==null?void 0:ae.inputs)||[],te=e.hints||[],Oe=!r&&e.solution&&(v||y>=Math.max(2,te.length+1)),_=e.kind==="predict",se=!!e.gui&&!_,de=Bn(se),Ie=async W=>{if(e.setup&&await Te(e.setup.code,{timeoutMs:6e3}),!se)return Te(b,{inputs:W,timeoutMs:e.timeoutMs||4e3,onPhase:P});de.watch(!1),await de.show();const K=await Ft(b,{inputs:W,timeoutMs:e.timeoutMs||2e4,onPhase:P,gui:se});return de.watch(!0),{...K,gui:se}},we=A.useRef([]),ve=async W=>{if(w)return;const K=typeof W=="string";we.current=K?[...we.current,W]:[],I("run"),j(null),K?E(le=>Mn(le,W)):(ee.current++,T.current.runs++);const oe=$n(await Ie(we.current));oe.error&&(q.current.push(oe.error.type),T.current.errors.push(oe.error.type)),E(oe),I(null),P("")},je=async()=>{if(w)return;I("check"),ee.current++,se&&(de.watch(!1),await de.show());const{ok:W,items:K,coach:oe,first:le,errors:ke}=await An(e,b,{onPhase:P});if(q.current.push(...ke),T.current.errors.push(...ke),E(le),j({ok:W,items:K,coach:oe}),I(null),P(""),W){if(!R){H(!0),z.current=!0;const ce=T.current,ye=n==null?void 0:n({attempts:ce.checks+1,runs:ce.runs,errors:[...new Set(ce.errors)].slice(0,8),secs:ce.secs,hints:ce.hints,solution:ce.solution},b),rt=b;r||Promise.resolve(ye).then(lt=>p.markSolved(rt,lt&&lt.programSaved),()=>p.markSolved(rt))}}else{T.current.checks++;const ce=K.find(ye=>!ye.ok);ce&&(T.current.lastFail=Kn(ce.label+(ce.msg?": "+ce.msg:""))),i(ye=>ye+1),m(ye=>Math.min(te.length,Math.max(ye,y)))}},$=A.useMemo(()=>f!=null&&f.error&&!S?Ge(f.error,b):null,[f,S]),N=(W,K="#fff",oe=!1)=>({padding:"10px 18px",borderRadius:8,border:"none",background:oe?h.borderStrong:W,color:K,fontWeight:700,fontSize:14,cursor:oe?"not-allowed":"pointer",fontFamily:"inherit"});return c.jsx("div",{onPointerDownCapture:Q,onKeyDownCapture:Q,onFocusCapture:Q,style:{background:h.card,border:`1.5px solid ${R?me(h.green,"66"):h.border}`,borderRadius:14,padding:18,marginTop:18,boxShadow:"0 1px 0 rgba(22,41,74,.04)"},children:c.jsxs("div",{className:"fh-ex",children:[c.jsxs("div",{children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8,flexWrap:"wrap"},children:[c.jsx("span",{style:{fontFamily:pe,fontSize:11,letterSpacing:1.2,fontWeight:700,color:"#fff",background:d.color,padding:"3px 8px",borderRadius:5},children:d.label}),R&&c.jsx("span",{style:{fontSize:12,fontWeight:700,color:h.green},children:"✓ Solved"})]}),c.jsx("div",{style:{fontSize:17,fontWeight:700,color:h.text,marginBottom:6},children:e.title}),c.jsx("div",{style:{fontSize:13,color:h.muted,marginBottom:10},children:d.verb}),c.jsx("div",{style:{fontSize:14.5,color:h.slate,lineHeight:1.65},children:e.task}),(e.show||_)&&c.jsxs("div",{style:{marginTop:12},children:[c.jsx("div",{style:{fontFamily:pe,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:_?`TRACE THIS PROGRAM${(V=e.inputs)!=null&&V.length?` — THE USER TYPES ${e.inputs.map(W=>`"${W}"`).join(", ")}`:""}`:e.showLabel||((be=e.typeLines)!=null&&be.length?"TYPE THE ✎ LINES — DON'T COPY":"TYPE THIS — DON'T COPY")}),c.jsx("pre",{style:{margin:0,fontFamily:Z,fontSize:14,lineHeight:1.6,background:h.surface,border:`1px dashed ${h.borderStrong}`,borderRadius:8,padding:"10px 12px",color:h.text,userSelect:"none",whiteSpace:"pre-wrap",overflowWrap:"anywhere",fontVariantLigatures:"none"},children:_?e.code:(re=e.typeLines)!=null&&re.length?c.jsx(_n,{code:e.show,lines:e.typeLines}):e.show})]}),e.picture&&c.jsxs("div",{style:{marginTop:12},children:[c.jsx("div",{style:{fontFamily:pe,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:"WHAT YOUR WINDOW SHOULD LOOK LIKE"}),e.picture]}),((it=D[0])==null?void 0:it.expect)!==void 0&&!((at=D[0])!=null&&at.hidden)&&c.jsxs("div",{style:{marginTop:12},children:[c.jsxs("div",{style:{fontFamily:pe,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:[D[0].look?"WHAT THE CHECKER SHOULD SEE":"EXPECTED OUTPUT",ne.length?` (when the user types ${ne.map(W=>`"${W}"`).join(", ")})`:""]}),c.jsx("pre",{style:{margin:0,fontFamily:Z,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.55,background:h.termBg,color:h.termText,borderRadius:8,padding:"10px 12px",whiteSpace:"pre-wrap"},children:fe(D[0].expect)||" "})]}),((ot=D[0])==null?void 0:ot.expect)===void 0&&e.expectNote&&c.jsxs("div",{style:{marginTop:12},children:[c.jsx("div",{style:{fontFamily:pe,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:e.expectNote.label||"EXPECTED OUTPUT (ONE POSSIBLE ORDER: THREADS TAKE TURNS AS THE SCHEDULER DECIDES)"}),c.jsx("pre",{style:{margin:0,fontFamily:Z,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.55,background:h.termBg,color:h.termText,borderRadius:8,padding:"10px 12px",whiteSpace:"pre-wrap"},children:e.expectNote.sample}),e.expectNote.note&&c.jsx("div",{style:{fontSize:13,color:h.slate,marginTop:4},children:e.expectNote.note})]}),te.length>0&&c.jsxs("div",{style:{marginTop:14},children:[te.slice(0,o).map((W,K)=>c.jsxs("div",{style:{background:me(h.amber,"1A"),border:`1px solid ${me(h.amber,"66")}`,borderRadius:8,padding:"8px 12px",fontSize:13.5,color:h.text,marginBottom:6,lineHeight:1.55},children:["💡 ",c.jsxs("strong",{children:["Hint ",K+1,":"]})," ",W]},K)),o<te.length&&c.jsx("button",{onClick:()=>m(W=>W+1),disabled:y===0&&ee.current===0,style:{background:"none",border:"none",color:y===0&&ee.current===0?h.muted:h.bronze,fontWeight:700,fontSize:13,cursor:"pointer",padding:0,fontFamily:"inherit"},children:y===0&&ee.current===0?"💡 Hints unlock after your first try":`💡 I'm stuck — show hint ${o+1}`})]}),Oe&&!R&&c.jsx("div",{style:{marginTop:10},children:u?c.jsxs("div",{children:[v&&c.jsx(ct,{style:{marginTop:4}}),c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"6px 0 4px"},children:[c.jsx("div",{style:{fontFamily:pe,fontSize:10.5,letterSpacing:1.2,color:h.bronze},children:_?"WHAT JAVA PRINTS — FIND WHERE YOUR TRACE WENT WRONG, THEN TYPE IT":"ONE CORRECT SOLUTION — STUDY IT, THEN TYPE IT"}),v&&c.jsx("button",{onClick:J,"data-copy-solution":!0,style:{marginLeft:"auto",padding:"4px 10px",borderRadius:7,border:`1.5px solid ${h.green}`,background:h.green,color:"#fff",fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit"},children:"📋 Copy"})]}),F&&c.jsx("div",{role:"status",style:{fontSize:12.5,fontWeight:700,color:F.startsWith("Copied")?h.green:h.red,marginBottom:4},children:F}),c.jsx("pre",{"data-solution":!0,style:{margin:0,fontFamily:Z,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.6,background:h.surface,border:`1px dashed ${h.borderStrong}`,borderRadius:8,padding:"10px 12px",userSelect:v?"text":"none",cursor:v?"text":"default",whiteSpace:"pre-wrap",overflowWrap:"anywhere",color:h.text},children:e.solution})]}):c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[c.jsx("button",{onClick:()=>x(!0),style:{background:"none",border:"none",color:h.slate,fontSize:13,cursor:"pointer",textDecoration:"underline",padding:0,fontFamily:"inherit"},children:v&&y<Math.max(2,te.length+1)?"Show solution":"Still stuck? Show one correct solution (you'll still type it)"}),v&&c.jsx(ct,{})]})})]}),c.jsxs("div",{style:{minWidth:0},children:[_&&c.jsx("div",{style:{fontFamily:pe,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:"YOUR PREDICTION — TYPE THE OUTPUT, LINE BY LINE"}),c.jsx(qt,{value:b,onChange:k,onRun:_?je:()=>ve(),allowPaste:e.allowPaste||v,minLines:e.minLines||(_?4:6),members:!_&&Zt({unitId:l,exam:!!r,teacher:v})}),c.jsxs("div",{style:{display:"flex",gap:8,marginTop:10,flexWrap:"wrap",alignItems:"center"},children:[!_&&c.jsx("button",{onClick:()=>ve(),disabled:!!w||C==="failed",style:N(h.navy,"#fff",!!w),children:w==="run"?"Running…":"▶ Run"}),c.jsx("button",{onClick:je,disabled:!!w||C==="failed",style:N(h.green,"#fff",!!w),children:w==="check"?"Checking…":_?"✓ Check my prediction":"✓ Check my answer"}),(e.starter!==void 0||((st=e.typeLines)==null?void 0:st.length))&&b!==g&&c.jsx("button",{onClick:()=>{k(g),E(null),j(null)},style:{...N("transparent",h.slate),border:`1px solid ${h.border}`,fontWeight:600},children:"↺ Reset"}),c.jsxs("span",{style:{fontSize:12,color:h.muted,marginLeft:"auto"},children:[C==="loading"&&!w&&"⏳ Starting Java (the first visit takes about 30 s)…",w&&C!=="ready"&&"⏳ Waiting for Java to start…",w&&C==="ready"&&se&&"⏳ Windows take a few seconds (longer the first time)…",C==="failed"&&c.jsx("span",{style:{color:h.red},children:"Java couldn't start — check your internet and reload."})]})]}),c.jsxs("div",{style:{marginTop:10,background:h.termBg,borderRadius:10,padding:"10px 14px",minHeight:70,maxHeight:340,overflow:"auto"},children:[c.jsx("div",{style:{fontFamily:pe,fontSize:10,letterSpacing:1.4,color:"#8EA0BF",marginBottom:6},children:_?"JAVA'S OUTPUT":f!=null&&f.looked?"WHAT THE CHECKER SAW":"OUTPUT"}),_&&!f?c.jsx("div",{style:{color:"#8EA0BF",fontFamily:Z,fontSize:13},children:"Java's real output appears here once your prediction is right."}):c.jsx(zn,{run:f,onInput:_?null:ve,live:se?de.live:""})]}),se&&c.jsx(Rn,{win:de}),$&&c.jsx("div",{style:{marginTop:10},children:c.jsx(wt,{c:$})}),S&&c.jsx("div",{style:{marginTop:10},children:S.ok?c.jsxs("div",{style:{background:me(h.green,"14"),border:`1.5px solid ${h.green}`,borderRadius:10,padding:"12px 14px",color:h.green,fontWeight:700,fontSize:14.5},children:["🎉 Correct! ",e.success||(_?"Your trace matches Java exactly.":"Every test passed."),p.available&&p.accountSolved&&c.jsx(Lt,{style:{marginTop:6}})]}):c.jsxs(c.Fragment,{children:[S.coach&&c.jsx(wt,{c:S.coach}),c.jsx("div",{style:{marginTop:S.coach?8:0,background:h.surface,border:`1px solid ${h.border}`,borderRadius:10,padding:"10px 14px"},children:S.items.map((W,K)=>c.jsxs("div",{style:{fontSize:13.5,color:W.ok?h.green:h.red,padding:"3px 0",lineHeight:1.55},children:[W.ok?"✓":"✗"," ",c.jsx("strong",{children:W.label}),W.msg?c.jsxs("span",{style:{color:h.slate},children:[" — ",W.msg]}):""]},K))})]})}),!r&&!(R&&(S!=null&&S.ok))&&c.jsx(Nn,{prog:p,passed:R})]})]})})}export{Z as C,qn as F,pe as M,Nn as R,Lt as S,h as T,Rn as W,Te as a,qt as b,Ge as c,bt as d,Mn as e,$n as f,Wn as g,Pn as h,Jn as i,Zn as j,Xn as k,Gn as l,Zt as m,fe as n,mn as o,fn as p,Ft as r,Ln as s,me as t,Bn as u,Ze as w};
