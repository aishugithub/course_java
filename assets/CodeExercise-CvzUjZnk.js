const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MemberList-qhgCGsXl.js","assets/index-C9e7-0AG.js","assets/index-Ds2urtpT.css","assets/programs-CdkkHBfw.js"])))=>i.map(i=>d[i]);
import{r as O,j as c,_ as Jt,t as It,l as Ut,p as Ht,O as Kt,u as _t,a as Vt,T as ft}from"./index-C9e7-0AG.js";import{s as Yt,u as qt}from"./programs-CdkkHBfw.js";const h={bg:"#F1EEE6",surface:"#FBF9F4",card:"#FFFFFF",deep:"#EDE8DC",border:"#E7E0D2",borderStrong:"#D6CCB8",text:"#16294A",slate:"#40506A",muted:"#7A879B",navy:"#16294A",amber:"#E7A13E",bronze:"#B08343",blue:"#2B5FB3",green:"#1F7A4D",red:"#B0322F",orange:"#B0651F",purple:"#6B4FA8",teal:"#0E7C86",yellow:"#9A6B00",codeBg:"#FFFDF8",gutter:"#F5F1E8",kw:"#7A3E9D",str:"#1F7A4D",num:"#B0651F",com:"#8A97AB",fn:"#2B5FB3",termBg:"#16294A",termText:"#E7EAF0",termErr:"#FFA195",termIn:"#F0B860"},wi="'Space Grotesk', system-ui, sans-serif",ge="'Space Mono', ui-monospace, Consolas, monospace",Z="ui-monospace, 'Cascadia Code', Consolas, 'Space Mono', monospace",te=(e,t="18")=>e+t,Gt="// ✎",De=/^(\s*)\/\/ ✎.*$/;function Xt(e,t){const n=new Set(t);return e.split(`
`).map((o,i)=>n.has(i+1)?`${o.match(/^ */)[0]}${Gt} type line ${i+1} here`:o).join(`
`)}function Zt(e){var t;return(t=e.typeLines)!=null&&t.length&&e.show?Xt(e.show,e.typeLines):e.starter??""}const Qt={Object:`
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
  `},nt=new Set("byte short int long float double boolean char void".split(" ")),je=new Set("public private protected static final abstract synchronized transient volatile native default strictfp".split(" ")),en=new Set("assert break case catch class continue do else enum extends finally for if implements import instanceof interface new package return super switch this throw throws try while true false null".split(" ")),gt=/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\d[\w]*(?:\.\d\w*|\.(?![\w.]))?)|([A-Za-z_$][\w$]*)|(->|\S)/g;function Lt(e){const t=[],n=[];gt.lastIndex=0;let o;for(;o=gt.exec(e);){const i=o.index,l=i+o[0].length,s=o[0];o[1]?n.push({s:i,e:s.startsWith("//")||!s.endsWith("*/")||s.length<4?l+1:l}):(o[2]&&n.push({s:i,e:s.length>1&&s.endsWith(s[0])?l:l+1}),o[3]&&n.push({s:i,e:l+1}),t.push({t:s,s:i,e:l,k:o[2]?s[0]==='"'?"str":"chr":o[3]?"num":o[4]?"id":"sym"}))}return{toks:t,quiet:n}}const X=(e,t=[],n=0,o=e)=>({name:e,args:t,dims:n,full:o}),Ce=X("Object"),G=e=>e&&e.k==="id"&&!en.has(e.t)&&!je.has(e.t);function ie(e,t){var s,d,m,u,b,x,k,F,y,L,E;if(!G(e[t]))return null;let n=e[t].t,o=n,i=[];for(t++;((s=e[t])==null?void 0:s.t)==="."&&G(e[t+1])&&!nt.has(o);)o=e[t+1].t,n+="."+o,t+=2;if(((d=e[t])==null?void 0:d.t)==="<"){for(t++;e[t]&&e[t].t!==">";){if(e[t].t===","){t++;continue}if(e[t].t==="?"){if(t++,((m=e[t])==null?void 0:m.t)==="extends"||((u=e[t])==null?void 0:u.t)==="super"){const p=ie(e,t+1);if(!p)return null;i.push(p[0]),t=p[1]}else i.push(Ce);continue}const D=ie(e,t);if(!D)return null;if(i.push(D[0]),t=D[1],((b=e[t])==null?void 0:b.t)==="extends"){const p=ie(e,t+1);if(!p)return null;t=p[1]}}if(((x=e[t])==null?void 0:x.t)!==">")return null;t++}let l=0;for(;((k=e[t])==null?void 0:k.t)==="["&&((F=e[t+1])==null?void 0:F.t)==="]";)l++,t+=2;return((y=e[t])==null?void 0:y.t)==="."&&((L=e[t+1])==null?void 0:L.t)==="."&&((E=e[t+2])==null?void 0:E.t)==="."?[{...X(o,i,l+1,n),many:!0},t+3]:[X(o,i,l,n),t]}const ue=e=>(e.args.length?`${e.full}<${e.args.map(ue).join(", ")}>`:e.full)+(e.many?"[]".repeat(e.dims-1)+"...":"[]".repeat(e.dims));function be(e,t){if(t&&Object.hasOwn(t,e.name)){const n=t[e.name];return{...n,dims:n.dims+e.dims,many:e.many}}return e.args.length?{...e,args:e.args.map(n=>be(n,t))}:e}const Ye=(e,t)=>Object.fromEntries(e.map((n,o)=>[n,t[o]||Ce])),Ne=e=>{var t;return((t=ie(Lt(e).toks,0))==null?void 0:t[0])||Ce},$e=e=>{const t=[];let n=0,o="";for(const i of e)i==="<"&&n++,i===">"&&n--,i===","&&!n?(t.push(o.trim()),o=""):o+=i;return o.trim()&&t.push(o.trim()),t};let Oe=null;function Me(){if(Oe)return Oe;Oe=new Map;for(const[e,t]of Object.entries(Qt)){const[,n,o,i]=e.match(/^(\w+)(?:<([^>]*)>)?(?:\s+extends\s+(.*))?$/),l=t.split(`
`).map(s=>s.trim()).filter(Boolean).map(s=>{const[,d,m,u,b,x]=s.match(/^((?:static |protected )*)(\w+)(?:\(([^)]*)\))? : (\S.*?) \| (.+)$/)||(()=>{throw new Error(`javaCatalogue.js, ${n}: cannot read "${s}"`)})();return{kind:u===void 0?"field":"method",name:m,type:Ne(b),note:x,params:u===void 0?null:$e(u).map(k=>({type:Ne(k),name:""})),isStatic:d.includes("static"),access:d.includes("protected")?"protected":"public"}});Oe.set(n,{name:n,lib:!0,generics:o?$e(o):[],supers:i?$e(i).map(Ne):[],members:l})}return Oe}function tn(e){const{toks:t,quiet:n}=Lt(e),o=a=>e.lastIndexOf(`
`,a-1)+1,i=a=>{const r=o(a);return e.slice(r,a).match(/^\s*/)[0].length},l=a=>!e.slice(o(a.s),a.s).trim(),s=new Array(t.length).fill(-1);{const a=[];t.forEach((r,g)=>{var f;if(r.k==="sym")if(r.t==="("||r.t==="[")a.push(g);else if(r.t===")"||r.t==="]"){const S=a[a.length-1];S!==void 0&&t[S].t===(r.t===")"?"(":"[")&&(s[S]=g,s[g]=S,a.pop())}else(r.t==="}"||r.t===";"&&a.length&&!["for","try"].includes((f=t[a[a.length-1]-1])==null?void 0:f.t))&&(a.some(S=>t.slice(S,g).some(v=>v.t==="{"))||(a.length=0))})}const m=t.filter(a=>a.k==="sym"&&a.t==="{").length!==t.filter(a=>a.k==="sym"&&a.t==="}").length,u={open:-1,close:t.length,parent:null,kids:[]},b=new Array(t.length),x=[];let k=u;const F=a=>{k.close=a,k=k.parent};t.forEach((a,r)=>{if(m&&k!==u&&a.t==="class"&&i(a.s)===0){let g=r;for(;g>0&&je.has(t[g-1].t);)g--;if(l(t[g])&&t[g].s===o(t[g].s))for(;k!==u;)F(g)}if(a.k==="sym"&&a.t==="}"){if(k===u){b[r]=u;return}if(m&&l(a)){const g=i(a.s);if(g>k.indent){b[r]=k;return}for(;k.parent!==u&&k.indent>g;)F(r)}F(r),b[r]=k;return}if(b[r]=k,a.k==="sym"&&a.t==="{"){const g={open:r,close:t.length,parent:k,kids:[],indent:i(a.s)};k.kids.push(g),x.push(g),k=g}});const y=[];t.forEach((a,r)=>{var S,v,A,M,J;if(a.k!=="id"||!(["class","interface","enum"].includes(a.t)||a.t==="record"&&["(","<"].includes((S=t[r+2])==null?void 0:S.t))||((v=t[r-1])==null?void 0:v.t)==="."||!G(t[r+1]))return;const g={name:t[r+1].t,kind:a.t,generics:[],supers:[],members:[],outer:null,block:null,isStatic:!1,access:"package"};for(let R=r-1;R>=0&&je.has(t[R].t);R--)t[R].t==="static"&&(g.isStatic=!0),["private","public","protected"].includes(t[R].t)&&(g.access=t[R].t);let f=r+2;if(((A=t[f])==null?void 0:A.t)==="<"){const R=ie(t,r+1);R&&(g.generics=R[0].args.map(H=>H.name),f=R[1])}if(a.t==="record"&&((M=t[f])==null?void 0:M.t)==="("&&s[f]>0){const R=s[f];for(let H=f+1;H<R;){const Q=ie(t,H);if(!Q||!G(t[Q[1]])){H++;continue}const ne={name:t[Q[1]].t,type:Q[0],isStatic:!1,at:Q[1]};g.members.push({...ne,kind:"field",access:"private",note:""},{...ne,kind:"method",params:[],access:"public",note:"reads this part of the record"}),H=Q[1]+1}f=R+1}for(;t[f]&&(t[f].t==="extends"||t[f].t==="implements"||t[f].t===",");){const R=ie(t,f+1);if(!R)break;g.supers.push(R[0]),f=R[1]}((J=t[f])==null?void 0:J.t)==="{"&&(g.block=x.find(R=>R.open===f)),g.block&&(g.block.cls=g),y.push(g)}),x.forEach(a=>{var S,v;if(a.cls||((S=t[a.open-1])==null?void 0:S.t)!==")"||s[a.open-1]<0)return;let r=s[a.open-1]-1,g=r;for(;g>0&&t[g].t!=="new"&&r-g<12&&!["(",")",";","{","}"].includes(t[g].t);)g--;const f=((v=t[g])==null?void 0:v.t)==="new"&&ie(t,g+1);f&&f[1]===r+1&&(a.cls={name:"",kind:"class",generics:[],supers:[f[0]],members:[],outer:null,block:a,access:"package"},y.push(a.cls))});const L=a=>{for(;a&&!a.cls;)a=a.parent;return a?a.cls:null};y.forEach(a=>{a.block&&(a.outer=L(a.block.parent))});const E=[],D=a=>{var g;const r=t[a-1];return!r||r.t==="@"?!r:(r.k==="sym"?[";","{","}","(",",",")",":",">"].includes(r.t):je.has(r.t)||r.t==="instanceof"||r.t==="else"||r.t==="do")||((g=t[a-2])==null?void 0:g.t)==="@"?!0:l(t[a])&&r.t!=="."&&r.t!=="new"&&r.t!=="return"},p=a=>{const r=b[a];for(;a<r.close&&!(b[a]===r&&t[a].t===";");)a++;return a},C=a=>{var f;let r=s[a]<0?a:s[a]+1;if(((f=t[r])==null?void 0:f.t)==="throws")for(;t[r]&&t[r].t!=="{"&&t[r].t!==";";)r++;const g=x.find(S=>S.open===r);return g?g.close:p(Math.min(r,t.length-1))},j=new Array(t.length).fill(-1);{const a=[];t.forEach((r,g)=>{for(;a.length&&s[a[a.length-1]]<g;)a.pop();a.length&&(j[g]=a[a.length-1]),(r.t==="("||r.t==="[")&&r.k==="sym"&&s[g]>g&&a.push(g)}),t.forEach((r,g)=>{j[g]>=0&&b[g].open>j[g]&&(j[g]=-1)})}let T=-1;t.forEach((a,r)=>{var U,ee,P,Y,de,fe,Fe,_,se,he,Ae,Se,Ee;if(a.t==="->"){const N=((U=t[r-1])==null?void 0:U.t)===")"&&s[r-1]>=0?t.slice(s[r-1]+1,r-1).filter(G):G(t[r-1])?[t[r-1]]:[],$=x.find(V=>V.open===r+1),q=$?$.close:j[r]>=0?s[j[r]]:p(r);N.length>1&&!t.slice(s[r-1]+1,r-1).some(V=>V.t===",")||N.forEach(V=>E.push({name:V.t,type:null,from:r,to:q}));return}if(r<T||!G(a)||!D(r))return;let g=r,f=[];if(((ee=t[r-1])==null?void 0:ee.t)===">"){let N=r-1,$=0;for(;N>0&&![";","{","}","("].includes(t[N].t);N--)if(t[N].t===">")$++;else if(t[N].t==="<"&&--$===0)break;if(t[N].t!=="<"||!(je.has((P=t[N-1])==null?void 0:P.t)||[";","{","}"].includes((Y=t[N-1])==null?void 0:Y.t)))return;f=t.slice(N+1,r-1).filter((q,oe)=>G(q)&&["<",","].includes(t[N+oe].t)&&(oe===0||t[N+oe].t===",")).map(q=>q.t),g=N}const S=ie(t,r);if(!S||!G(t[S[1]])||nt.has(t[S[1]].t))return;const[v,A]=S;if(e.slice(t[A-1].e,t[A].s).includes(`
`))return;const M=b[r],J=j[r],R=[];for(let N=g-1;N>=0&&je.has(t[N].t);N--)R.push(t[N].t);const H=L(M),Q=(H==null?void 0:H.kind)==="interface",ne=R.find(N=>["private","public","protected"].includes(N))||(Q?"public":"package");if(((de=t[A+1])==null?void 0:de.t)==="("){const N=s[A+1],$=N>=0?(fe=t[N+1])==null?void 0:fe.t:null;if(!(R.length||J<0&&($==="{"||$==="throws"||Q&&M===(H==null?void 0:H.block)))||!H||v.name==="var"||v.name==="record")return;const oe=[];let V=A+2;for(;N>=0&&V<N;){if(t[V].t===","||t[V].t==="final"){V++;continue}const re=ie(t,V);if(!re||!G(t[re[1]])){V++;continue}oe.push({type:re[0],name:t[re[1]].t}),V=re[1]+1}const ye=Ye(f,[]);H.members.push({kind:"method",name:t[A].t,type:be(v,ye),params:oe.map(re=>({...re,type:be(re.type,ye)})),isStatic:R.includes("static"),access:ne,note:"",at:A});return}if(v.name==="void"||J>=0&&t[J].t==="[")return;const I=J<0&&H&&(M===H.block||R.some(N=>N!=="final")),B=J>=0?C(J):M.close;let W=A;for(;G(t[W]);){let N=0,$=W+1;for(;((Fe=t[$])==null?void 0:Fe.t)==="["&&((_=t[$+1])==null?void 0:_.t)==="]";)N++,$+=2;const q={name:t[W].t,type:{...v,dims:v.dims+N},from:W,to:B};if(v.name==="var"&&(q.type=null,((se=t[$])==null?void 0:se.t)==="="?q.init=[$+1,p($)]:((he=t[$])==null?void 0:he.t)===":"&&(q.each=[$+1,J>=0?s[J]:$+1])),I?H.members.push({kind:"field",name:q.name,type:q.type,isStatic:R.includes("static")||Q,access:ne,note:"",at:W}):E.push(q),J>=0&&((Ae=t[J-1])==null?void 0:Ae.t)!=="for")break;const oe=b[$];for(;t[$]&&![",",";",")",":"].includes(t[$].t)||t[$]&&b[$]!==oe;)s[$]>$&&($=s[$]),$++;if(((Se=t[$])==null?void 0:Se.t)!==","||t.slice(W,$).some((V,ye)=>V.t==="("&&s[W+ye]<0)||!["=",",",";","["].includes((Ee=t[$+2])==null?void 0:Ee.t))break;W=$+1,T=Math.max(T,W+1)}}),y.filter(a=>a.kind==="enum"&&a.block).forEach(a=>{let r=!0;for(let f=a.block.open+1;f<a.block.close&&t[f].t!==";";f++)b[f]!==a.block||j[f]>=0||(r&&G(t[f])?(a.members.push({kind:"field",name:t[f].t,type:X(a.name),isStatic:!0,access:"public",note:"",at:f}),r=!1):t[f].t===","&&(r=!0));const g=(f,S,v,A,M)=>a.members.push({kind:"method",name:f,type:S,params:v,isStatic:A,access:"public",note:M});g("values",X(a.name,[],1),[],!0,"all the constants, as an array"),g("valueOf",X(a.name),[{type:X("String"),name:""}],!0,"the constant with this name"),g("name",X("String"),[],!1,"the constant's name"),g("ordinal",X("int"),[],!1,"its position in the list (the first is 0)")});const w=new Map;return t.forEach((a,r)=>{var S;if(a.t!=="extends"||!G(t[r-1])||!["<",","].includes((S=t[r-2])==null?void 0:S.t))return;const g=ie(t,r+1),f=t[r-1].t;g&&w.set(f,w.has(f)&&ue(w.get(f))!==ue(g[0])?Ce:g[0])}),{code:e,toks:t,quiet:n,mate:s,blockAt:b,root:u,classes:y,vars:E,bounds:w,classOfBlock:L}}function nn(e,t){const{toks:n,mate:o,classes:i,vars:l}=e,s=p=>i.find(C=>C.name===p&&p),d=p=>s(p)||Me().get(p)||null,m=e.classOfBlock(e.blockAt[Math.min(t,n.length-1)]||e.root),u=(p,C=[])=>{const j=[],T=new Set,w=(r,g)=>{!r||T.has(r)||(T.add(r),j.push({c:r,map:g}),r.supers.forEach(f=>{const S=be(f,g),v=d(f.name);v&&w(v,Ye(v.generics,S.args))}))};w(p,Ye(p.generics,C));const a=Me().get("Object");return T.has(a)||j.push({c:a,map:{}}),j},b=(p,C,j,T,w)=>{for(const{c:a,map:r}of u(p,C)){const g=a.members.filter(v=>v.name===j&&v.kind===T);if(!g.length)continue;const f=T==="method"?g.filter(v=>v.params.length===w):g,S=[...new Set((f.length?f:g).map(v=>v.type?ue(be(v.type,r)):""))];return S.length!==1||!S[0]?null:be((f.length?f:g)[0].type,r)}return null};let x=0;const k=(p,C)=>{let j=null;for(const T of l)T.name===p&&T.from<C&&C<=T.to&&(!j||T.from>j.from)&&(j=T);if(j){if(j.type)return{type:j.type};if(j.init)return y(...j.init);if(j.each){const T=y(...j.each);return T!=null&&T.type?F(T.type):null}return null}for(let T=e.classOfBlock(e.blockAt[Math.min(C,n.length-1)]);T;T=T.outer)if(u(T).some(({c:w})=>w.members.some(a=>a.kind==="field"&&a.name===p))){const w=b(T,T.generics.map(a=>X(a)),p,"field");return w?{type:w}:null}return s(p)||Me().has(p)&&p!=="State"?{cls:!0,name:p}:null},F=p=>{if(p.dims)return{type:{...p,dims:p.dims-1}};const C=d(p.name),j=C&&u(C,p.args).find(T=>T.c.name==="Iterable");return j?{type:j.map.E||j.map.T||Ce}:null},y=(p,C)=>{if(x++>20||C<=p)return null;const j=L(C);return j&&j.start===p?j:null},L=p=>{var T,w,a,r,g,f,S,v,A,M,J,R,H,Q,ne;const C=n[p-1];if(!C||x++>200)return null;if(C.k==="str")return{type:X("String"),start:p-1};if(C.t==="]"&&C.k==="sym"){const I=o[p-1];if(I<1)return null;const B=L(I);return!((T=B==null?void 0:B.type)!=null&&T.dims)||B.made?null:{type:{...B.type,dims:B.type.dims-1},start:B.start}}if(C.t===")"&&C.k==="sym"){const I=o[p-1];if(I<0)return null;let B=I-1;if(((w=n[B])==null?void 0:w.t)===">"){let U=0;do n[B].t===">"&&U++,n[B].t==="<"&&U--,B--;while(B>0&&U>0)}if(G(n[B])||["this","super"].includes((a=n[B])==null?void 0:a.t)){if(!G(n[B]))return null;let U=B;for(;((r=n[U-1])==null?void 0:r.t)==="."&&G(n[U-2]);)U-=2;if(((g=n[U-1])==null?void 0:g.t)==="new"){const P=ie(n,U);return!P||P[1]!==I||!d(P[0].name)?null:{type:P[0],start:U-1}}if(B!==I-1)return null;const ee=I+1===p-1?0:1+E(I,p-1);if(((f=n[B-1])==null?void 0:f.t)==="."){const P=L(B-1);if(!P)return null;const Y=D(P,n[B].t,ee);return Y&&{type:Y,start:P.start}}for(let P=e.classOfBlock(e.blockAt[B]);P;P=P.outer)if(u(P).some(({c:Y})=>Y.members.some(de=>de.kind==="method"&&de.name===n[B].t))){const Y=b(P,P.generics.map(de=>X(de)),n[B].t,"method",ee);return Y&&{type:Y,start:B}}return null}if(((S=n[B])==null?void 0:S.k)==="id"&&!["return","else","do","case","throw","assert"].includes(n[B].t))return null;if(((v=n[I+1])==null?void 0:v.t)==="("&&o[I+1]>0){const U=ie(n,I+2);if(U&&U[1]===o[I+1]&&U[1]+1<p-1){let ee=!0;for(let P=U[1]+1;P<p-1;P++)o[P]>P?P=o[P]:n[P].k==="sym"&&n[P].t!=="."&&(ee=!1);return ee&&d(U[0].name)?{type:U[0],start:I}:null}}const W=y(I+1,p-1);return W!=null&&W.type?{type:W.type,start:I}:null}if(C.k!=="id")return null;if(C.t==="this"){if(((A=n[p-2])==null?void 0:A.t)==="."){const B=s((M=n[p-3])==null?void 0:M.t);return B?{type:X(B.name,B.generics.map(W=>X(W))),self:B,start:p-3}:null}const I=e.classOfBlock(e.blockAt[p-1]);return I?{type:X(I.name,I.generics.map(B=>X(B))),self:I,start:p-1}:null}if(C.t==="super"){const I=e.classOfBlock(e.blockAt[p-1]);if(!I)return null;const B=I.supers.find(W=>d(W.name)&&I.kind!=="interface");return!B&&I.supers.length?null:{type:B||Ce,viaSuper:!0,start:p-1}}if(C.t==="class"&&((J=n[p-2])==null?void 0:J.t)==="."){const I=L(p-2);return I!=null&&I.cls?{type:X("Class"),start:I.start}:null}if(!G(C)||nt.has(C.t))return null;if(((R=n[p-2])==null?void 0:R.t)==="."){const I=L(p-2);if(!I)return null;if(I.cls&&(i.find(ee=>{var P;return ee.name===C.t&&((P=ee.outer)==null?void 0:P.name)===I.name})||I.name==="Thread"&&C.t==="State"))return{cls:!0,name:C.t,start:I.start};if((H=I.type)!=null&&H.dims)return null;const B=I.self||d(I.cls?I.name:I.type.name),W=B&&b(B,((Q=I.type)==null?void 0:Q.args)||[],C.t,"field");return W?{type:W,start:I.start}:null}const j=k(C.t,p-1);return j&&{...j,start:p-1,isNew:((ne=n[p-2])==null?void 0:ne.t)==="new"}},E=(p,C)=>{let j=0;for(let T=p+1;T<C;T++)o[T]>T?T=o[T]:n[T].t===","&&e.blockAt[T]===e.blockAt[p]&&j++;return j},D=(p,C,j)=>{var w,a;if((w=p.type)!=null&&w.dims)return C==="clone"?p.type:null;const T=p.self||d(p.cls?p.name:p.type.name);return T?b(T,((a=p.type)==null?void 0:a.args)||[],C,"method",j):null};return{before:L,find:d,own:s,family:u,here:m}}const We=(e,t)=>e.quiet.some(n=>t>n.s&&t<n.e),Pe=e=>{for(;e!=null&&e.outer;)e=e.outer;return e};function on(e,t){var T,w;const n=e.slice(Math.max(0,t-200),t).match(/\.([A-Za-z_$][\w$]*)?$/);if(!n)return null;const o=n[1]||"",i=t-o.length-1,l=tn(e);if(We(l,i)||We(l,i+1)||We(l,t))return null;const s=l.toks.findIndex(a=>a.s===i&&a.t===".");if(s<1||l.toks[s-1].t===".")return null;const d=e.slice(e.lastIndexOf(`
`,i)+1,i);if(/^\s*(import|package)\b/.test(d))return null;const m=nn(l,s),u=m.before(s);if(!u)return null;u.type&&!u.type.dims&&!u.self&&!m.find(u.type.name)&&l.bounds.has(u.type.name)&&(u.type=l.bounds.get(u.type.name));const b=(a,r,g)=>{const f=o.toLowerCase(),S=g.filter(v=>v.name.toLowerCase().startsWith(f));return S.length?{title:a,isStatic:r,dot:i,prefix:o,items:S}:null};if((T=u.type)!=null&&T.dims)return b(ue(u.type),!1,[{kind:"field",name:"length",sig:"length",ret:"int",note:"how many boxes the array has (no brackets after it)"},{kind:"method",name:"clone",sig:"clone()",ret:ue(u.type),note:"a copy of the array"}]);const x=!!u.cls,k=u.self||m.find(x?u.name:u.type.name);if(!k)return null;const F=Pe(m.here),y=u.self||u.viaSuper,L=[],E=new Set,D=m.family(k,((w=u.type)==null?void 0:w.args)||[]),p=x?l.classes.filter(a=>a.name&&a.outer===k&&!(a.access==="private"&&Pe(a)!==F)):[],C=a=>({kind:"class",name:a.name,sig:a.name,ret:a.kind,note:""});if(u.isNew)return b(k.name,!0,p.map(C));for(const{c:a,map:r}of D){if(x&&a!==k&&a.kind==="interface")continue;const g=a.lib?a.members:[...a.members.filter(f=>f.kind==="field"),...a.members.filter(f=>f.kind==="method")];for(const f of g){if(!!f.isStatic!==x||f.access==="private"&&(a!==k||Pe(a)!==F||!F)||a.lib&&f.access==="protected"&&!y)continue;const S=(f.params||[]).map(M=>ue(be(M.type,r))),v=f.kind==="field"?f.name:`${f.name}(${S.join()})`;if(E.has(v))continue;E.add(v);const A=f.kind==="field"?f.name:`${f.name}(${S.map((M,J)=>f.params[J].name?`${M} ${f.params[J].name}`:M).join(", ")})`;L.push({kind:f.kind,name:f.name,sig:A,ret:f.type?ue(be(f.type,r)):"?",note:f.note})}}L.push(...p.map(C)),x&&/\bClass\s*<|\bjava\.lang\.(?:reflect|annotation)\b/.test(e)&&L.push({kind:"field",name:"class",sig:"class",ret:"Class",note:"the Class object that describes this class (reflection)"});const j=x?k.name:u.self?u.self.name||ue(u.self.supers[0]):ue(u.type);return b(j,x,L)}const bt=(e,t)=>{try{return on(e,t)}catch(n){return console.warn("member list:",n),null}};function an(e,t){const[n,o]=O.useState(null),i=O.useRef(null),l=(m,u)=>o(b=>u?{code:m,found:u}:b&&null),s=(m,u)=>{if(!e)return;const b=bt(m,u);b||(i.current=null),l(m,b&&i.current===m.slice(0,b.dot)?null:b)},d=e&&n&&n.code===t?n.found:null;return{open:d,typed:s,moved:(m,u)=>{if(!d||m===u&&m===d.dot+1+d.prefix.length)return;const b=m===u?bt(t,m):null;l(t,b&&b.dot===d.dot?b:null)},hide:()=>{d&&(i.current=t.slice(0,d.dot),o(null))},close:()=>o(m=>m&&null)}}const sn=O.lazy(()=>Jt(()=>import("./MemberList-qhgCGsXl.js"),__vite__mapDeps([0,1,2,3])).catch(()=>({default:()=>null}))),rn=new Set("abstract assert boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long new package private protected public return short static super switch this throw throws try var void while true false null".split(" ")),ln=new Set("System String Scanner Math Integer Double Character Boolean Object out in println print printf nextInt nextLine nextDouble next length charAt equals main args".split(" "));function cn(e){const t=/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\b\d+(?:\.\d+)?[LlFfDd]?\b)|([A-Za-z_]\w*)|(\s+|.)/g,n=[];let o,i=0;for(;o=t.exec(e);){const[l,s,d,m,u]=o;let b=h.text,x={};s&&s.startsWith("// ✎")?(b=h.bronze,x.background=te(h.amber,"2E")):s?(b=h.com,x.fontStyle="italic"):d?b=h.str:m?b=h.num:u&&rn.has(u)?(b=h.kw,x.fontWeight=600):u&&ln.has(u)&&(b=h.fn),n.push(c.jsx("span",{style:{color:b,...x},children:l},i++))}return n}const yt=22;function dn({value:e,onChange:t,onRun:n,allowPaste:o=!1,minLines:i=6,readOnly:l=!1,label:s="Main.java",members:d=!1}){const m=O.useRef(null),u=O.useRef(null),b=O.useRef(null),[x,k]=O.useState(""),F=Math.max(i,e.split(`
`).length),y=an(d&&!l,e),L=(w,a,r=a)=>{t(w),y.typed(w,r),requestAnimationFrame(()=>{m.current&&(m.current.selectionStart=a,m.current.selectionEnd=r)})},E=w=>{const a=w.target.value,r=w.target.selectionStart,g=a.split(`
`),f=e.split(`
`),S=a.slice(0,r).split(`
`).length-1,v=f[S],A=g[S];if(g.length===f.length&&v!==A&&v!==void 0&&De.test(v)){let M=0;for(;M<v.length&&M<A.length&&v[M]===A[M];)M++;let J=0;for(;J<v.length-M&&J<A.length-M&&v[v.length-1-J]===A[A.length-1-J];)J++;const R=v.match(De)[1]+A.slice(M,A.length-J);g[S]=R,L(g.join(`
`),g.slice(0,S).join(`
`).length+(S?1:0)+R.length);return}t(a),y.typed(a,r)},D=w=>{const a=w.target,r=a.selectionStart,g=a.selectionEnd;if(w.key==="Escape"&&y.hide(),(w.ctrlKey||w.metaKey)&&w.key==="Enter"){w.preventDefault(),y.close(),n==null||n();return}if(r===g&&!w.ctrlKey&&!w.metaKey&&!w.altKey&&(w.key.length===1||w.key==="Backspace"||w.key==="Delete")){const f=e.lastIndexOf(`
`,r-1)+1,S=e.indexOf(`
`,r),v=S<0?e.length:S,A=e.slice(f,v).match(De);if(A){w.preventDefault();const M=A[1]+(w.key.length===1?w.key:"");L(e.slice(0,f)+M+e.slice(v),f+M.length);return}}if(w.key==="Tab"){w.preventDefault();const f=e.lastIndexOf(`
`,r-1)+1;if(w.shiftKey){const S=e.slice(f).match(/^ {1,4}/);S&&L(e.slice(0,f)+e.slice(f+S[0].length),Math.max(f,r-S[0].length))}else if(r!==g){const S=e.slice(f,g).replace(/^/gm,"    ");L(e.slice(0,f)+S+e.slice(g),r+4,f+S.length)}else L(e.slice(0,r)+"    "+e.slice(g),r+4);return}if(w.key==="Enter"){w.preventDefault();const f=e.lastIndexOf(`
`,r-1)+1,S=e.slice(f,r);let v=S.match(/^ */)[0];/\{\s*(\/\/.*)?$/.test(S)&&(v+="    ");const A=`
`+v;L(e.slice(0,r)+A+e.slice(g),r+A.length);return}if(w.key==="}"&&r===g){const f=e.lastIndexOf(`
`,r-1)+1,S=e.slice(f,r);if(/^ {4,}$/.test(S)){w.preventDefault(),L(e.slice(0,r-4)+"}"+e.slice(g),r-3);return}}if(w.key==="Backspace"&&r===g&&r>0){const f=e.lastIndexOf(`
`,r-1)+1,S=e.slice(f,r);S.length&&/^ +$/.test(S)&&S.length%4===0&&(w.preventDefault(),L(e.slice(0,r-4)+e.slice(r),r-4))}},p=w=>{o||(w.preventDefault(),k("Type it in yourself — that's how your fingers learn Java. ✍️"),setTimeout(()=>k(""),2600))},C=()=>{if(u.current&&m.current){const{scrollTop:w,scrollLeft:a}=m.current;u.current.style.transform=`translate(${-a}px, ${-w}px)`,b.current.style.transform=`translateY(${-w}px)`}};O.useLayoutEffect(C);const j={margin:0,padding:"10px 12px",fontFamily:Z,fontSize:14.5,lineHeight:`${yt}px`,whiteSpace:"pre",overflow:"auto",tabSize:4,border:"none",letterSpacing:0,fontVariantLigatures:"none",fontFeatureSettings:'"liga" 0, "calt" 0'},T=`min(${Math.min(F,22)*yt+36}px, max(170px, calc(var(--fh-vh, 1vh) * 100 - 190px)))`;return c.jsxs("div",{style:{border:`1.5px solid ${h.borderStrong}`,borderRadius:10,overflow:"hidden",background:h.codeBg,position:"relative"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"6px 12px",background:h.deep,borderBottom:`1px solid ${h.border}`,fontSize:12,color:h.slate},children:[c.jsx("span",{style:{width:9,height:9,borderRadius:5,background:h.amber}}),c.jsx("span",{style:{fontFamily:Z},children:s}),c.jsx("span",{style:{marginLeft:"auto",color:h.muted,fontSize:11},children:l?"read only":"Tab = indent · Ctrl+Enter = run"})]}),c.jsxs("div",{style:{display:"flex",height:T},children:[c.jsx("div",{style:{overflow:"hidden",minWidth:40,background:h.gutter,borderRight:`1px solid ${h.border}`,userSelect:"none"},children:c.jsx("div",{ref:b,"data-fh-gutter":!0,style:{...j,overflow:"visible",padding:"10px 8px",textAlign:"right",color:h.muted,willChange:"transform"},children:Array.from({length:Math.max(F,e.split(`
`).length)},(w,a)=>c.jsx("div",{children:a+1},a))})}),c.jsxs("div",{style:{position:"relative",flex:1,minWidth:0},children:[c.jsx("div",{"aria-hidden":!0,style:{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none"},children:c.jsxs("pre",{ref:u,"data-fh-code-layer":!0,style:{...j,overflow:"visible",minWidth:"100%",minHeight:"100%",boxSizing:"border-box",width:"max-content",color:h.text,willChange:"transform"},children:[cn(e),`
`]})}),c.jsx("textarea",{ref:m,value:e,readOnly:l,onChange:E,onKeyDown:l?void 0:D,onSelect:w=>y.moved(w.target.selectionStart,w.target.selectionEnd),onBlur:y.close,onScroll:C,onPaste:p,onDrop:p,spellCheck:!1,autoCorrect:"off",autoCapitalize:"off",autoComplete:"off","data-gramm":"false","aria-label":"Java code editor",style:{...j,position:"absolute",inset:0,width:"100%",height:"100%",resize:"none",outline:"none",background:"transparent",color:"transparent",caretColor:h.text}})]})]}),y.open&&c.jsx(O.Suspense,{fallback:null,children:c.jsx(sn,{list:y.open,pre:u,ta:m})}),x&&c.jsx("div",{style:{position:"absolute",left:"50%",bottom:12,transform:"translateX(-50%)",background:h.navy,color:"#fff",padding:"8px 14px",borderRadius:8,fontSize:13,boxShadow:"0 4px 14px rgba(0,0,0,.18)",whiteSpace:"nowrap"},children:x})]})}const hn=7;function un({unitId:e,exam:t=!1,teacher:n=!1}={}){if(n)return!0;if(t)return!1;const o=String(e||"");if(/^LabExp/.test(o)||/^UnitTK_/.test(o))return!0;const i=o.match(/^Unit(\d+)_/);return!!i&&Number(i[1])>=hn}const pn=`class FhThreads {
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
}`,Ft=String.raw`([A-Za-z_]\w*(?:\[[^\]\n]*\])?(?:\.[A-Za-z_]\w*(?:\[[^\]\n]*\])?)*)`,mn=new RegExp(String.raw`(^|[;{}\s])${Ft}\.join\(\s*\)\s*;`,"gm"),fn=new RegExp(String.raw`(^|[^\w.])${Ft}\.isAlive\(\s*\)`,"gm"),gn=e=>/\b(Thread|Runnable)\b/.test(e);function At(e){const t=/\bstatic\s+void\s+main\s*\([^)]*\)[^{;]*\{/.exec(e);if(!t)return null;const n=t.index+t[0].length-1;let o=0;for(let i=n;i<e.length;i++){const l=e[i],s=e[i+1];if(l==="/"&&s==="/"){if(i=e.indexOf(`
`,i),i<0)return null;continue}if(l==="/"&&s==="*"){if(i=e.indexOf("*/",i+2),i<0)return null;i++;continue}if(l==='"'||l==="'"){for(i++;i<e.length&&e[i]!==l;i++)if(e[i]==="\\"&&i++,e[i]===`
`)return null;continue}if(l==="{")o++;else if(l==="}"&&--o===0)return{open:n,close:i}}return null}function bn(e,{wrapMain:t=!0}={}){if(!gn(e)||/\bclass\s+FhThreads\b/.test(e))return{src:e,extraFrom:null};let n=e.replace(mn,(l,s,d)=>`${s}FhThreads.join(${d});`).replace(fn,(l,s,d)=>`${s}FhThreads.alive(${d})`);const o=t?At(n):null;o&&(n=n.slice(0,o.open+1)+" FhThreads.begin(); try {"+n.slice(o.open+1,o.close)+"} finally { FhThreads.end(); }"+n.slice(o.close));const i=e.split(`
`).length;return{src:n+`
`+pn,extraFrom:i+1}}const yn=`class FhFileWriter extends java.io.FileWriter {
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
}`,wn=`class FhObjectInputStream extends java.io.ObjectInputStream {
    FhObjectInputStream(java.io.InputStream in) throws java.io.IOException { super(in); }
    protected Class<?> resolveClass(java.io.ObjectStreamClass d) throws java.io.IOException, ClassNotFoundException {
        try {
            return Class.forName(d.getName(), false, FhObjectInputStream.class.getClassLoader());
        } catch (ClassNotFoundException e) {
            return super.resolveClass(d);
        }
    }
}`,ze="File(?:Writer|OutputStream)|ObjectInputStream",xn=e=>e.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g,t=>t.replace(/[^\n]/g," "));function vn(e,t){let n=0,o=-1;for(let i=t;i<e.length;i++){const l=e[i];if(l==="("||l==="["||l==="{")n++;else if(l===")"||l==="]"||l==="}"){if(--n===0)return o>0&&!/charset/i.test(e.slice(o,i))}else if(l===","&&n===1){if(o>0)return!1;o=i}}return!1}function Sn(e){const t={src:e,extraFrom:null};if(!new RegExp(`\\bnew\\s+(?:java\\.io\\.)?(?:${ze})\\b`).test(e))return t;const n=xn(e);if(new RegExp(`\\bclass\\s+(?:Fh)?(?:${ze})\\b`).test(n))return t;let o="",i=0;const l=new Set;for(const s of n.matchAll(new RegExp(`\\bnew(\\s+)(?:java\\.io\\.)?(${ze})\\s*\\(`,"g"))){const d=s[2]==="ObjectInputStream";!d&&!vn(n,s.index+s[0].length-1)||(l.add(d?wn:yn),o+=`${e.slice(i,s.index)}new${s[1]}Fh${s[2]}(`,i=s.index+s[0].length)}return i?{src:`${o}${e.slice(i)}
${[...l].join(`
`)}`,extraFrom:e.split(`
`).length+1}:t}const En=`class FhWindow extends java.awt.EventQueue {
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
}`,Bt=e=>/\b(JFrame|JPanel|JLabel|JButton|javax\.swing)\b/.test(e);function jn(e){if(!Bt(e)||/\bclass\s+FhWindow\b/.test(e))return{src:e,extraFrom:null};let t=e.replace(/\bEXIT_ON_CLOSE\b/g,"DISPOSE_ON_CLOSE").replace(/\bSystem\s*\.\s*exit\s*\(/g,"FhWindow.exit(");const n=At(t);n&&(t=t.slice(0,n.open+1)+" FhWindow.begin(); try {"+t.slice(n.open+1,n.close)+"} finally { FhWindow.end(); }"+t.slice(n.close));const o=e.split(`
`).length;return{src:t+`
`+En,extraFrom:o+1}}const kn="https://cjrtnc.leaningtech.com/4.2/loader.js",wt=`/app${new URL("/course_java/engine/",location.href).pathname}`;let ke=null,qe=null,Rt="idle",Je=null,Re=Promise.resolve(),Be={file:null,code:null,answer:null};const Ge=new Set,Ue=e=>{Rt=e,Ge.forEach(t=>t(e))};function Cn(e){return Ge.add(e),e(Rt),()=>Ge.delete(e)}function Tn(e){return window.cheerpjInit?Promise.resolve():new Promise((t,n)=>{const o=document.createElement("script");o.src=e,o.onload=t,o.onerror=n,document.head.appendChild(o)})}function it(){return Je||(Je=(async()=>{try{Ue("loading"),await Tn(kn),await window.cheerpjInit({version:17,status:"none"});const e=await window.cheerpjRunLibrary(`${wt}fhrunner.jar:${wt}ecj.jar`);qe=e,ke=await e.FhRunner,await ke.compile("Main.java","public class Main { public static void main(String[] a) { for (int i = 0; i < 2; i++) System.out.println(i); } }"),await ke.run("Main","",2e3),Ue("ready")}catch(e){console.error(e),Ue("failed")}})()),Je}function ot(e){const t=e.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,""),n=t.match(/public\s+(?:final\s+)?class\s+([A-Za-z_]\w*)/)||t.match(/\bclass\s+([A-Za-z_]\w*)/);return n?n[1]:null}const On=e=>e.replace(/[\u0001\u0002]/g,"");async function In(e,t,n,o,i){var f,S;if(await it(),!ke)return{stdout:"",error:{type:"RunnerError",msg:"Java could not start in this browser."},compileErrors:[]};const l=ot(e),s=i||l;if(!l)return{stdout:"",className:l,error:{type:"NoClass",msg:"No class found"},compileErrors:[]};o==null||o("compiling");const d=l+".java",m=Sn(e),u=jn(m.src),b=bn(u.src,{wrapMain:!Bt(e)}),x=b.src,k=m.extraFrom||u.extraFrom||b.extraFrom,y=Be.file===d&&Be.code===x?Be.answer:await ke.compile(d,x);if(Be={file:d,code:x,answer:y},y.startsWith("ERR")){let v=y.split(`
`).slice(1).filter(Boolean).map(A=>{const[M,J,...R]=A.split("|");return{line:+M||null,pos:+J,msg:R.join("|")}});return k&&v.some(A=>!A.line||A.line<k)&&(v=v.filter(A=>!A.line||A.line<k)),{stdout:"",className:l,error:{type:"CompileError",line:(f=v[0])==null?void 0:f.line,msg:(S=v[0])==null?void 0:S.msg},compileErrors:v}}o==null||o("running");const L=t.length?t.join(`
`)+`
`:"",E=await ke.run(s,L,n),D=E.indexOf(`
`),p=E.slice(0,D),C=E.slice(D+1),[j,...T]=p.split(" "),w={NEEDS_INPUT:"NeedsInput",TIMEOUT:"Timeout",TOO_MUCH_OUTPUT:"TooMuchOutput"};let a=null;j==="EXCEPTION"?a={type:T[0].split(".").pop(),line:+T[1]>0?+T[1]:null,msg:"",full:T[0]}:j==="RUNNER"?a={type:T[0]==="no"?"NoMain":"RunnerError",msg:T.join(" ")}:w[j]&&(a={type:w[j],msg:""});const r=j==="EXCEPTION"?C.replace(/Exception in thread "main"[\s\S]*$/,""):C,g=j==="EXCEPTION"?(C.match(/Exception in thread "main"[\s\S]*$/)||[""])[0]:"";return{stdout:On(r),trace:g,className:l,error:a,compileErrors:[]}}function Ie(e,{inputs:t=[],timeoutMs:n=4e3,onPhase:o,mainClass:i}={}){const l=Re.then(()=>In(e,t,n,o,i));return Re=l.catch(()=>{}),l}function Ln(){const e=Re.then(async()=>qe&&await(await qe.java.lang.System).getProperty("fh.live")||"");return Re=e.catch(()=>{}),e.catch(()=>"")}const Xe=(e,t)=>t?(e.split(`
`)[t-1]||"").trim():"",xt={printf:["System.out.printf",'Java has printf too, but it belongs to System.out: System.out.printf("%d\\n", n);  For a simple line, System.out.println(...) is easier.',"C"],puts:["System.out.println","Java's version of puts is System.out.println(...).","C"],scanf:["a Scanner","Java reads typed input with a Scanner: sc.nextInt() for a whole number, sc.nextLine() for a line of text. No & and no %d.","C"],strlen:[".length()","In Java a String knows its own length: name.length().","C"],NULL:["null",`Java's "nothing" value is null, in lowercase.`,"C"],malloc:["new","Java makes objects with new and frees them for you (the garbage collector). No malloc, no free.","C"],free:["nothing","Java frees memory for you — the garbage collector does it. Just delete this line.","C"]},vt={True:["true","Java's booleans are lowercase: true and false."],False:["false","Java's booleans are lowercase: true and false."],None:["null",`Java's "nothing" value is null.`],print:["System.out.println","In Java, printing is System.out.println(...) — or System.out.print(...) to stay on the same line."],input:["a Scanner","Java reads typed input with a Scanner: sc.nextLine() for text, sc.nextInt() for a whole number."],len:[".length()","In Java a String knows its own length: name.length()."],str:["String","Java's text type is String (capital S)."],elif:["else if","Java writes else if as two words."]},He={string:"String",scanner:"Scanner",system:"System",integer:"Integer",math:"Math"},Ke={bool:"boolean",unsigned:"int",FILE:"a Scanner / File",struct:"a class"},St=e=>xt[e]?[...xt[e]]:vt[e]?[...vt[e],"Python"]:null;function Fn(e,t=""){const n=e.msg||"",o=e.line,i=Xe(t,o),l=(d,m,u)=>({title:d,body:m,tip:u,line:o,src:i,raw:n});let s;if(/^Syntax error, insert ";"/.test(n))return l("Missing semicolon ;","Every Java statement ends with a semicolon — it is Java's full stop. Java noticed it was missing at the end of this line.","Put ; at the end of the statement.");if(s=n.match(/^Syntax error, insert "}" to complete/))return l("A { has no matching }","Every { needs a } that closes it. One block (a class, a method, an if or a loop) was opened but never closed.","Count your braces. Indenting each block makes the missing } easy to spot.");if(/^Syntax error, insert "\)"/.test(n))return l("A ( has no matching )","Brackets come in pairs. Java reached the end of the statement before the ) that closes it.","Check the brackets on this line pair up.");if(/String literal is not properly closed/.test(n))return l('A string is missing its closing "','Text in Java goes between two double quotes. This one starts with " but never ends.','Add the closing " before the bracket.');if(/Invalid character constant/.test(n))return l('Text needs "double quotes"',"Same as in C: single quotes hold exactly ONE character (a char, like 'A'); text (a String) needs double quotes.",`Write "hello", not 'hello'.`);if(s=n.match(/^(\w+) cannot be resolved to a variable/)){const d=s[1],m=St(d);if(m)return l(`"${d}" is ${m[2]}, not Java`,m[1],`Use ${m[0]}.`);const b=[...t.matchAll(/\b(?:int|double|String|boolean|char|long|float|var|Scanner)\s+([A-Za-z_]\w*)/g)].map(x=>x[1]).find(x=>x.toLowerCase()===d.toLowerCase());return b?l(`"${d}" is not "${b}"`,`Java is case-sensitive: ${d} and ${b} are different names.`,`Write ${b}.`):l(`Java doesn't know "${d}"`,`A variable must be declared — given a type — before it is used, e.g.  int ${d} = 0;  Is it spelt the same everywhere? Was it declared inside a different { } block?`,`Declare ${d} (with its type) before this line, or fix the spelling.`)}if(s=n.match(/^([\w.]+) cannot be resolved to a type/)){const d=s[1];if(d==="Scanner")return l("Java can't find Scanner","Scanner lives in the package java.util. Java only knows classes from java.lang (String, System, Math…) without being told where to look.","Add  import java.util.Scanner;  as the very first line.");if(Ke[d])return l(`"${d}" is C, not Java`,d==="bool"?"Java's true/false type is spelt boolean.":`Java has no ${d}. Use ${Ke[d]}.`,`Use ${Ke[d]}.`);const m=d.split(".")[0];return He[m]?l(`"${m}" needs a capital letter`,`Class names in Java start with a capital: ${He[m]}. Java is case-sensitive.`,`Write ${He[m]}.`):l(`Java doesn't know the type "${d}"`,"Is it spelt right, with the right capitals? If it comes from a library, it needs an import line at the top.","Check the spelling, or add the import.")}if(s=n.match(/^The method (\w+)\((.*)\) is undefined for the type (\w+)/)){const[,d,,m]=s;if(m==="PrintStream")return l(`System.out has no method "${d}"`,"System.out knows print, println and printf.",'Check the spelling: println is p-r-i-n-t-l-n ("print line").');const u=St(d);return u?l(`"${d}( )" is ${u[2]}, not Java`,u[1],`Use ${u[0]}.`):l(`There is no method "${d}" here`,`Java looked for a method called ${d} in ${m} and found none. Check the spelling and the capitals.`,"Fix the method name.")}if(s=n.match(/^Type mismatch: cannot convert from (\S+) to (\S+)/)){const[,d,m]=s;return d==="int"&&m==="boolean"?l("= is not ==","A single = stores a value. To compare, Java needs ==. An if needs a true/false question.","Use == to compare."):d==="String"&&m==="int"?l("Text is not a number",'Java will not quietly turn text into a number. "5" (in quotes) is text; 5 is a number.',"Remove the quotes, or convert with Integer.parseInt(text) — or read it with sc.nextInt()."):d==="double"&&m==="int"?l("A decimal won't fit in an int","An int holds whole numbers only. Java refuses to throw away the decimal part silently.","Make the variable a double, or convert on purpose: (int) value."):l(`A ${d} can't go into a ${m}`,`Every variable in Java has a fixed type. This value is a ${d}, but the place it's going expects a ${m}.`,"Change the variable's type, or convert the value.")}if(/\bclass\s+\w+\s+(extend|extent|extents|inherits)\s+\w+/.test(i||""))return l("extends needs its s","Java's inheritance keyword is spelled exactly extends.","Write  class Child extends Parent {");if(s=n.match(/^The local variable (\w+) may not have been initialized/)){const d=t.match(new RegExp(`\\b([A-Z]\\w*)\\s+${s[1]}\\s*;`));return d&&d[1]!=="String"?l(`${s[1]} points to no object`,`${d[1]} ${s[1]}; only makes a label. No ${d[1]} object exists until new builds one.`,`Write  ${d[1]} ${s[1]} = new ${d[1]}();`):l(`${s[1]} has no value yet`,`Java insists that a variable gets a value before it is read. On some path through your code, ${s[1]} is used before anything is stored in it.`,`Give it a starting value, e.g.  int ${s[1]} = 0;`)}return(s=n.match(/^(\w+) cannot be resolved or is not a field/))&&s[1]==="length"?l("length( ) needs brackets for a String","For a String, length is a method: name.length(). (Arrays are different: arr.length, no brackets.)","Write .length()"):(s=n.match(/^The public type (\w+) must be defined in its own file/))?l("Class name and file name must match",`In Java a public class called ${s[1]} must live in ${s[1]}.java.`,"Keep one public class per program."):/^This method must return a result of type/.test(n)?l("Some path doesn't return","The method promises to return a value, but on at least one path (e.g. when the if is false) it reaches the end without a return.","Add a return for every path — often at the end of the method."):/^Unhandled exception type/.test(n)?l("A checked exception is not dealt with",`This line can throw ${n.replace(/^Unhandled exception type\s*/,"")}, and Java wants your program to say what happens then.`,"Put the line in try { ... } catch (...) { ... }, or add throws to the method's header (Lesson 10.5)."):/^Unreachable code/.test(n)?l("This line can never run","It comes after a return, break or endless loop, so Java can never reach it — and Java treats that as a mistake.","Move or remove the line."):/Syntax error on token "#"/.test(n)||/^\s*#\s*include/.test(i)?l("#include is C, not Java","Java has no preprocessor. Classes from java.lang (System, String, Math) need nothing; others are brought in with import, e.g.  import java.util.Scanner;","Delete the #include line."):l("Java can't compile this yet",n,"Read the line Java points to, and the one just above it.")}const An={InputMismatchException:["The input wasn't the kind Scanner expected",`sc.nextInt() wants a whole number, but what was typed (e.g. "seventy", or 7.5) isn't one. The program stops.`,"Type a whole number — or read the line as text and check it."],ArrayIndexOutOfBoundsException:["Index outside the array","An array of length n has indexes 0 to n-1. The program asked for one that doesn't exist — often n itself.","Check the loop condition: i < arr.length, not i <= arr.length."],StringIndexOutOfBoundsException:["Position outside the String","A String of length n has positions 0 to n-1.","Check the index you pass to charAt / substring."],ArithmeticException:["Division by zero","Whole-number division by 0 has no answer, so Java stops the program.","Check the divisor isn't 0 before dividing."],NullPointerException:["Using something that is null","A variable that should hold an object holds null (nothing), and the program tried to use it.","Find which variable is null and give it a real object first."],FileNotFoundException:["The file isn't there","The program tried to open a file that doesn't exist (or a folder in its path doesn't).","Check the file's name letter by letter, and that the file is written before it is read."],NotSerializableException:["This object can't be saved","writeObject met an object whose class does not say implements Serializable. Every object inside the one you save needs it too.","Add implements Serializable to the class named in the message."],EOFException:["The file ended too early","The program tried to read one more object than the file holds.","Read exactly as many objects as you wrote, or save one ArrayList that holds them all."],InvalidClassException:["The class has changed","The file was written by a different version of this class.","Use the same serialVersionUID, or write the file again."],CloneNotSupportedException:["This class can't be cloned","super.clone() works only for a class that says implements Cloneable.","Add implements Cloneable to the class."],ClassCastException:["That object is another type","A cast such as (String) says what the object really is. This object is something else.","Check what was put in. With generics, such as ArrayList<String>, the compiler checks it for you."],ClassNotFoundException:["No class with that name","Class.forName(...) or readObject() needs a class that isn't in this program.","Check the class name, capital letters too."],NoSuchMethodException:["No method with that name","The class has no public method with this name and these parameter types.",'Check the spelling, and give the parameter types too: getMethod("add", int.class).'],NoSuchFieldException:["No field with that name","The class does not declare a field with this name.","Check the spelling, and use getDeclaredField for a private field."],IllegalAccessException:["That member is private","Reflection found the member, but private still counts.","Call setAccessible(true) on the field or method first."],InvocationTargetException:["The method you called has failed","invoke() found and ran the method, and the method itself threw an exception.","Look inside that method: getCause() gives its exception."],NumberFormatException:["That text isn't a number","Integer.parseInt(...) was given text it can't read as a whole number.","Check what is being converted."],StackOverflowError:["The method keeps calling itself","Each call waits for the next one, forever, until Java runs out of room.","Make sure the recursion has a base case that stops it."],Timeout:["Your program ran too long","It was stopped after a few seconds — usually a loop whose condition never becomes false.","Check that something inside the loop changes the condition (i++, reading new input…)."],TooMuchOutput:["Your program printed too much","It was stopped after 20,000 characters — almost always a loop that never ends.","Check the loop's condition and its update."],NoMain:["Java can't find main","Java starts a program at  public static void main(String[] args)  inside the class.","Check that line is spelt exactly."],NoClass:["There's no class yet","Every Java program lives inside a class:  public class Main { ... }","Wrap your code in a class with a main method."]};function Bn(e,t=""){const n=An[e.type];return n?{title:n[0],body:n[1],tip:n[2],line:e.line,src:Xe(t,e.line)}:{title:`${e.type}`,body:"The program stopped with this exception.",tip:"Read what the program was doing just before it stopped.",line:e.line,src:Xe(t,e.line)}}function Ze(e,t=""){return e?e.type==="CompileError"?Fn(e,t):Bn(e,t):null}const me=e=>e.replace(/\r/g,"").split(`
`).map(t=>t.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,"");function Et(e,t){const n=me(e),o=me(t);if(n===o)return null;if(n==="")return"Your program printed nothing. Did you use System.out.println( )?";if(n.toLowerCase()===o.toLowerCase())return"So close — the letters match but the capitals don't. Output must match exactly.";if(n.replace(/\s+/g,"")===o.replace(/\s+/g,""))return"The characters are right but the spacing differs — check spaces, and print vs println.";const i=n.split(`
`),l=o.split(`
`),s=l.findIndex((d,m)=>d!==i[m]);return s===-1?`Your output has ${i.length} lines; the expected output has ${l.length}. Each println makes one line.`:`Line ${s+1} differs. Expected "${l[s]}" but got "${i[s]??"(nothing)"}".`}const at=560,st=380;let pe=null,_e=null;const Qe=new Set,Dt=()=>Qe.forEach(e=>e());function Rn(e){return Qe.add(e),()=>Qe.delete(e)}const Nt=e=>!!(pe&&e&&pe.parentNode===e);function $t(){let e=document.getElementById("fh-lab-display-holder");return e||(e=document.createElement("div"),e.id="fh-lab-display-holder",e.style.cssText=`position:fixed;left:-10000px;top:0;width:${at}px;height:${st}px;overflow:hidden;`,document.body.appendChild(e)),e}function rt(){return _e||(_e=(async()=>{await it(),pe=document.createElement("div"),pe.className="fh-lab-display",pe.style.cssText=`width:${at}px;height:${st}px;`,$t().appendChild(pe),window.cheerpjCreateDisplay(-1,-1,pe)})()),_e}async function Dn(e){await rt(),e&&e.isConnected&&pe.parentNode!==e&&(e.appendChild(pe),Dt())}function Nn(e){Nt(e)&&($t().appendChild(pe),Dt())}const $n=`class FhT {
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
}`;function Mn(e,t){const n=ot(e),o=e.lastIndexOf("}");if(!n||o<0)return null;const i=e.slice(0,o),l=i.split(`
`).length+1;return{src:`${i}
public static class FhCheck {
${t}
}
${e.slice(o)}${/\bFhT\./.test(t)?`
${$n}`:""}`,extraFrom:l,mainClass:`${n}$FhCheck`}}const Wn=(e,t)=>`static void look() throws Exception {
${/^\s*\/\/no main/.test(t)?"":`${ot(e)}.main(new String[0]);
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
}`;async function Mt(e,{inputs:t=[],timeoutMs:n=6e3,checkClass:o,look:i,gui:l,onPhase:s}={}){var k,F,y;l&&await rt();const d=i?Wn(e,i):o;let m=e,u=null,b;if(d){const L=Mn(e,d);L&&({src:m,extraFrom:u,mainClass:b}=L)}const x=await Ie(m,{inputs:t,timeoutMs:n,onPhase:s,mainClass:b});if(((k=x.error)==null?void 0:k.type)==="CompileError"&&u){const L=x.compileErrors.filter(D=>!D.line||D.line<u),E=x.compileErrors.filter(D=>D.line&&D.line>=u);return!L.length&&E.length?{...x,error:{type:"HarnessError",msg:E[0].msg},compileErrors:[],harnessErrors:E}:{...x,compileErrors:L,error:{...x.error,line:(F=L[0])==null?void 0:F.line,msg:(y=L[0])==null?void 0:y.msg},harnessErrors:E}}return x}const Pn=e=>e.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"");function zn(e,t){var d;const n=me(t).split(`
`),o=me(e.expect).split(`
`),i=o.findIndex((m,u)=>m!==n[u]),l=(d=e.inputs)!=null&&d.length?`when the user types ${e.inputs.map(m=>`"${m}"`).join(", ")}`:"with different values",s=i>=0?` Expected "${o[i]}" but got "${n[i]??"(nothing)"}".`:"";return`Works for the example, but not ${l}.${s} ${e.why||"Check edge cases — or is something hard-coded?"}`}const Jn=e=>{var t;return((t=e.error)==null?void 0:t.type)==="CompileError"?"":e.error?e.trace||`Exception in thread "main" java.lang.${e.error.type}`:""};async function Un(e,t,n){e.gui&&await rt();const o=await Ie(e.code,{inputs:e.inputs||[],timeoutMs:e.timeoutMs||4e3,onPhase:n}),i=Jn(o),l=me(o.stdout+(i?`${o.stdout&&!o.stdout.endsWith(`
`)?`
`:""}${i.split(`
`)[0]}`:"")),s=me(t||"");if(s===l)return{ok:!0,items:[{ok:!0,label:"Prediction"}],coach:null,first:o,errors:[]};const d=l.split(`
`),m=s?s.split(`
`):[],u=d.findIndex((F,y)=>F!==m[y]),b=F=>F===1?"Line 1 is":`Lines 1–${F} are`,x=F=>F.replace(/\s+/g," ").trim();let k;return s?u===-1?k=`Your first ${d.length} line${d.length>1?"s are":" is"} right, but Java stops there — you predicted ${m.length} lines.`:m[u]===void 0?k=`${b(u)} right, but Java prints more: ${d.length} lines in all.`:x(m[u])===x(d[u])?k=`Line ${u+1} has the right values but the wrong spacing.`:k=`Line ${u+1} isn't what Java prints.${u>0?` (${b(u)} right.)`:""} Java prints ${d.length} line${d.length>1?"s":""} in all.`:k="Type the output you predict — every line, exactly as Java would print it.",{ok:!1,items:[{ok:!1,label:"Prediction",msg:k}],coach:null,first:null,errors:[]}}function Hn(e,t){const n=Pn(t),o=[];return(e.requires||[]).forEach(i=>{i.re.test(n)||o.push(i.msg)}),(e.forbids||[]).forEach(i=>{i.re.test(n)&&o.push(i.msg)}),o}async function Kn(e,t,{onPhase:n}={}){var u,b,x,k;if(e.kind==="predict")return Un(e,t,n);const o=(u=e.tests)!=null&&u.length?e.tests:[{inputs:[]}],i=[],l=[];let s=null,d=null,m=!1;for(let F=0;F<o.length;F++){const y=o[F];if(y.hidden&&m)continue;const L=y.setup||e.setup;L&&await Ie(L.code,{inputs:L.inputs||[],timeoutMs:6e3});const E=await Mt(t,{inputs:y.inputs||[],timeoutMs:e.timeoutMs||(e.gui?2e4:4e3),onPhase:n,gui:e.gui,look:y.look,checkClass:y.checkClass});F===0&&(s=y.look&&!E.error?{...E,looked:!0}:E);const D=y.label||(y.hidden?`Hidden test ${F+1}`:o.length>1?`Test ${F+1}`:"Output");if(((b=E.error)==null?void 0:b.type)==="CompileError"){l.push("CompileError"),d=Ze(E.error,t);const C=E.compileErrors.length;i.push({ok:!1,label:"Compiles",msg:`Java found ${C} problem${C>1?"s":""} before running anything.`});break}if(((x=E.error)==null?void 0:x.type)==="HarnessError"){i.push({ok:!1,label:D,msg:`The checker could not use your program (${E.error.msg}). Keep the class, field and method names the task gives you.`}),m||(m=!y.hidden);continue}if(((k=E.error)==null?void 0:k.type)==="NeedsInput"){const C=(y.inputs||[]).length;i.push({ok:!1,label:D,msg:`Your program asked for more input than the test types in (${C} line${C===1?"":"s"}). Does it read the same things the task says?`}),m||(m=!y.hidden);continue}if(E.error){l.push(E.error.type),d=Ze(E.error,t),i.push({ok:!1,label:D,msg:`Stopped with ${E.error.type}.${y.hidden&&y.why?" "+y.why:""}`});break}let p=null;y.expect!==void 0&&me(E.stdout)!==me(y.expect)&&(p=y.look?`${y.why?y.why+" ":""}${Et(E.stdout,y.expect)}`:y.hidden?zn(y,E.stdout):Et(E.stdout,y.expect)),!p&&y.check&&(p=y.check(E.stdout,E,t)),i.push({ok:!p,label:D,msg:p}),p&&!y.hidden&&(m=!0)}if(Hn(e,t).forEach(F=>i.push({ok:!1,label:"Rule",msg:F})),e.validate&&s&&!s.error){const F=e.validate(t,s);F&&i.push({ok:!1,label:"Rule",msg:F})}return{ok:i.length>0&&i.every(F=>F.ok),items:i,coach:d,first:s,errors:l}}const jt=500;function _n(e){const t=O.useRef(null),[n,o]=O.useState(!1),[i,l]=O.useState(""),[s,d]=O.useState(!1);O.useEffect(()=>{if(!e)return;const b=t.current,x=Rn(()=>o(Nt(b)));return()=>{x(),Nn(b)}},[e]),O.useEffect(()=>{if(!e||!n||!s)return;let b=!0,x=null;const k=async()=>{if(document.visibilityState==="visible"){const F=await Ln();b&&l(F)}b&&(x=setTimeout(k,jt))};return x=setTimeout(k,jt),()=>{b=!1,clearTimeout(x)}},[e,n,s]);const m=O.useCallback(async()=>{e&&await Dn(t.current)},[e]),u=O.useCallback(b=>{l(""),d(b)},[]);return{slot:t,here:n,live:i,show:m,watch:u}}function Vn({win:e}){return c.jsxs("div",{style:{marginTop:12},children:[c.jsx("div",{style:{fontFamily:ge,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:"YOUR WINDOW (PRESS ▶ RUN, THEN USE IT HERE)"}),c.jsxs("div",{style:{border:`1.5px solid ${h.borderStrong}`,borderRadius:10,overflowX:"auto",overflowY:"hidden",background:"#eee",maxWidth:at+3,height:e.here?st+16:"auto"},children:[!e.here&&c.jsx("div",{style:{padding:"16px 14px",fontSize:13.5,color:h.slate},children:"🪟 Your window opens here. The first window takes several seconds."}),c.jsx("div",{ref:e.slot,"data-java-window":!0})]})]})}function xi({title:e,width:t=300,height:n,children:o,caption:i,style:l}){return c.jsxs("figure",{style:{margin:0,maxWidth:"100%"},children:[c.jsxs("div",{style:{width:t,maxWidth:"100%",border:"1px solid #555",background:"#eee",boxShadow:"0 3px 10px rgba(22,41,74,.18)",fontFamily:"Arial, Helvetica, sans-serif",color:"#222"},children:[c.jsxs("div",{style:{background:"#5B9BD5",color:"#fff",fontSize:13,padding:"3px 6px",display:"flex",justifyContent:"space-between"},children:[c.jsx("span",{children:e}),c.jsx("span",{"aria-hidden":"true",children:"□ ×"})]}),c.jsx("div",{style:{height:n,position:"relative",overflow:"hidden",...l},children:o})]}),i&&c.jsx("figcaption",{style:{fontSize:12.5,color:h.muted,marginTop:4},children:i})]})}const Yn={background:"linear-gradient(#fff, #C9DBEE)",border:"1px solid #7A8A99",fontSize:13,fontWeight:700,color:"#333",padding:"4px 14px",fontFamily:"Arial, Helvetica, sans-serif",textAlign:"center"},vi=({children:e,style:t,...n})=>c.jsx("div",{style:{...Yn,...t},...n,children:e});function Wt({style:e}){return c.jsx("div",{style:{fontSize:13.5,fontWeight:700,color:h.green,...e},children:"✓ Your program is saved."})}function qn({prog:e,passed:t,where:n="lesson"}){if(!e.available)return null;if(t)return e.accountSolved?c.jsx(Wt,{style:{marginTop:10}}):null;const{code:o,saved:i,status:l,starter:s}=e,d=l==="saving"?"Saving…":l==="error"?"Could not save just now. Your work is still on this computer: please try again in a minute.":l==="expired"?"Your sign-in has expired. Sign in again, then press Resume later.":i&&i.code===o?Yt(i.at):i||o!==s?"Changes not saved yet":"",m=l==="error"||l==="expired";return c.jsxs("div",{style:{marginTop:12,display:"flex",gap:12,alignItems:"flex-start",flexWrap:"wrap",background:te(h.blue,"0C"),border:`1px solid ${te(h.blue,"33")}`,borderRadius:10,padding:"10px 12px"},children:[c.jsx("button",{onClick:e.resume,disabled:l==="saving",style:{flex:"0 0 auto",padding:"9px 16px",borderRadius:8,border:`1.5px solid ${h.blue}`,background:h.card,color:h.blue,fontWeight:700,fontSize:14,cursor:l==="saving"?"wait":"pointer",fontFamily:"inherit"},children:"🔖 Resume later"}),c.jsxs("div",{style:{flex:"1 1 240px",minWidth:0},children:[c.jsxs("div",{style:{fontSize:13,color:h.slate,lineHeight:1.55},children:["Out of time, or stuck on an error? Resume later keeps this unfinished program in your account, just as it is now. Open this ",n," again on any computer, look for the error, and carry on from where you stopped."]}),d&&c.jsx("div",{role:"status",style:{marginTop:4,fontSize:12.5,fontWeight:700,color:m?h.red:l==="saving"?h.muted:i&&i.code===o?h.green:h.bronze},children:d})]})]})}const Gn=e=>{var t;return((t=e==null?void 0:e.error)==null?void 0:t.type)==="NeedsInput"?{...e,error:null,waiting:!0}:e},Xn=(e,t)=>({...e,stdout:((e==null?void 0:e.stdout)||"")+t+`
`,waiting:!1,pending:!0});function Zn({onSubmit:e}){const[t,n]=O.useState(""),o=O.useRef(null);return O.useEffect(()=>{var i;(i=o.current)==null||i.focus()},[]),c.jsx("input",{ref:o,value:t,onChange:i=>n(i.target.value),spellCheck:!1,autoComplete:"off","aria-label":"Type the input your program asks for, then press Enter",onKeyDown:i=>{i.key==="Enter"&&(i.preventDefault(),e(t))},style:{fontFamily:Z,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.55,color:h.termText,caretColor:h.termText,background:"rgba(255,255,255,.08)",border:"none",borderBottom:"1px dashed #8EA0BF",outline:"none",padding:"0 4px",margin:0,width:"min(100%, 28ch)",verticalAlign:"baseline"}})}function Qn(){return c.jsx("div",{style:{color:"#8EA0BF",fontFamily:Z,fontSize:12,marginTop:6},children:"⌨ Your program is waiting for input: type it above and press Enter."})}async function ei(e){try{return await navigator.clipboard.writeText(e),!0}catch{}try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}const ti=/^Unit(\d+|CT\d+|TK)_\d+$/,ni=500;function ii({unitId:e,exam:t,spec:n,teacher:o}){if(t||!ti.test(e||"")||/^xm/.test(n.id))return!1;const i=It();return i==="on"||i==="off"&&!!o}function Le(e){var t;return e==null||typeof e=="boolean"?"":typeof e=="string"||typeof e=="number"?String(e):Array.isArray(e)?e.map(Le).join(""):Le((t=e.props)==null?void 0:t.children)}const xe=(e,t)=>(e=String(e??""),e.length>t?e.slice(0,t)+`
[cut]`:e),oi="a rule about how the program is written is not met yet; the student can read it under the program";function ai({spec:e,unitId:t,code:n,lastRun:o,verdict:i,changed:l}){var u,b;const s=e.kind==="predict",d=(u=e.tests)==null?void 0:u[0],m=o==null?void 0:o.error;return{unitId:t,exId:e.id,kind:e.kind,title:e.title,task:xe(Le(e.task).replace(/\s+/g," ").trim(),1500),code:xe(n,6e3),...s?{program:xe(e.code,6e3)}:{},...(b=e.typeLines)!=null&&b.length?{typeLines:e.typeLines}:{},...!s&&(d==null?void 0:d.expect)!==void 0&&!d.hidden?{expected:xe(me(d.expect),1e3)}:{},...!s&&(o!=null&&o.stdout)?{output:xe(o.stdout,1e3)}:{},...m?{error:xe(m.type==="CompileError"?(o.compileErrors||[]).slice(0,5).map(x=>`line ${x.line}: ${x.msg}`).join(`
`):`${m.type}${m.line?` at line ${m.line}`:""}`,1e3)}:{},...i&&!i.ok?{failed:xe(i.items.filter(x=>!x.ok).map(x=>`${x.label}: ${x.label==="Rule"?oi:x.msg||""}`).join(`
`),1e3)}:{},changed:!!l}}const et={BUSY:"The tutor is busy with other students. Please try again in a minute.",LIMIT:"You have used all your tutor questions for today. The hints under the task are still there, and you get new questions tomorrow.",FULL:"The tutor has answered all the questions it can for today. The hints under the task are still there. Please try again tomorrow.",OFF:"The tutor is switched off just now. The hints under the task are still there.",SESSION:"Your sign-in has expired. Sign in again to ask the tutor.",DOWN:"The tutor cannot answer just now. Please try again later. Everything else works as usual."};let Pt=null;const tt=new Set;function kt(e){Pt=e,tt.forEach(t=>t())}const si=()=>O.useSyncExternalStore(e=>(tt.add(e),()=>tt.delete(e)),()=>Pt),ve=e=>String(e||"").replace(/\s+/g,"");function ri(e,t,n){const o=ve(t.solution);if(/\n/.test(String(t.solution||"").trim())&&ve(e).includes(o)&&!ve(n).includes(o))return!0;const i=String(t.solution||"").split(`
`).map(d=>d.trim()).filter(Boolean);if(t.kind==="predict"){const d=`${t.code}
${n}
${Le(t.task)}`,m=(u,b)=>new RegExp(`(^|[^\\w.-])${b.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}(?![\\w]|\\.\\d)`).test(u);return i.some(u=>m(e,u)&&!m(d,u))}const l=ve(e),s=ve(n)+ve(Le(t.task));return i.map(ve).some(d=>d.length>=8&&l.includes(d)&&!s.includes(d))}const li="That reply would have given too much away, so I held it back. Which line are you working on, and what do you think each part of that line does?";async function ci({question:e,context:t,history:n,spec:o,code:i}){const l=Ut();if(!l)return{ok:!1,why:"SESSION"};const{unitId:s,exId:d,...m}=t,u=await Ht(l,{unitId:s,exId:d,question:e,context:m,history:n});if(!u||!u.success||!u.reply){const b=u&&et[u.code]?u.code:"DOWN";return b==="LIMIT"&&kt(0),{ok:!1,why:b}}return typeof u.left=="number"&&kt(u.left),{ok:!0,reply:ri(u.reply,o,i)?li:u.reply}}const di=e=>e.split(/`([^`\n]+)`/).map((t,n)=>n%2?c.jsx("code",{style:{fontFamily:Z,fontVariantLigatures:"none",fontSize:"0.94em"},children:t},n):t);function hi({getContext:e,passed:t}){const[n,o]=O.useState(!1),[i,l]=O.useState([]),[s,d]=O.useState(""),[m,u]=O.useState(!1),b=si(),x=O.useRef(null),k=O.useRef(null),F=O.useRef(!0);if(O.useEffect(()=>(F.current=!0,()=>{F.current=!1}),[]),O.useEffect(()=>{var E;n&&((E=x.current)==null||E.focus({preventScroll:!0}))},[n]),O.useEffect(()=>{k.current&&(k.current.scrollTop=k.current.scrollHeight)},[i,m,n]),t&&!i.length)return null;const y=async()=>{const E=s.trim();if(!E||m)return;d(""),u(!0),l(p=>[...p,{me:!0,text:E}]);let D;try{D=await ci({question:E,...e(),history:i.filter(p=>!p.trouble).slice(-4).map(({me:p,text:C})=>({me:!!p,text:C}))})}catch{D={ok:!1,why:"DOWN"}}if(F.current){if(u(!1),D.ok){l(p=>[...p,{text:D.reply}]);return}l(p=>[...p.slice(0,-1),{trouble:!0,text:et[D.why]||et.DOWN}]),d(p=>p||E)}};if(!n)return c.jsx("button",{"data-tutor-open":!0,onClick:()=>o(!0),style:{marginTop:12,padding:"9px 16px",borderRadius:8,border:`1.5px solid ${h.purple}`,background:h.card,color:h.purple,fontWeight:700,fontSize:14,cursor:"pointer",fontFamily:"inherit"},children:"💬 Ask the tutor"});const L=!!s.trim()&&!m;return c.jsxs("section",{"data-tutor":!0,"aria-label":"Ask the tutor",style:{marginTop:12,background:te(h.purple,"0C"),border:`1px solid ${te(h.purple,"55")}`,borderRadius:10,padding:"10px 12px"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[c.jsx("strong",{style:{fontSize:14.5,color:h.purple},children:"💬 Ask the tutor"}),It()==="off"&&c.jsx(Kt,{}),c.jsx("span",{style:{marginLeft:"auto",fontSize:12.5,color:h.slate},children:b===null?"":`${b} question${b===1?"":"s"} left today`}),c.jsx("button",{onClick:()=>o(!1),"aria-label":"Close the tutor",style:{border:"none",background:"none",color:h.slate,fontSize:18,lineHeight:1,cursor:"pointer",padding:4},children:"×"})]}),c.jsx("div",{style:{fontSize:12.5,color:h.slate,lineHeight:1.5,margin:"2px 0 8px"},children:"It gives hints, not answers, and it can be wrong. Your question and your code go to an AI service, without your name. Your teacher can see your questions and the replies."}),c.jsxs("div",{ref:k,role:"log","aria-live":"polite",style:{maxHeight:"min(320px, calc(var(--fh-vh, 1vh) * 50))",overflowY:"auto"},children:[i.map((E,D)=>c.jsx("div",{style:{display:"flex",justifyContent:E.me?"flex-end":"flex-start",marginBottom:8},children:c.jsx("div",{style:{maxWidth:"88%",padding:"8px 12px",borderRadius:10,fontSize:14,lineHeight:1.6,whiteSpace:"pre-wrap",overflowWrap:"anywhere",color:E.trouble?h.orange:h.text,background:E.me?te(h.purple,"1C"):h.card,border:`1px solid ${E.trouble?te(h.orange,"66"):E.me?"transparent":h.border}`},children:E.me?E.text:di(E.text)})},D)),m&&c.jsx("div",{style:{fontSize:13,color:h.slate,marginBottom:8},children:"The tutor is thinking…"})]}),c.jsxs("div",{style:{display:"flex",gap:8,alignItems:"flex-end"},children:[c.jsx("textarea",{ref:x,value:s,onChange:E=>d(E.target.value),maxLength:ni,rows:2,"aria-label":"Your question to the tutor",placeholder:"What are you stuck on?",onKeyDown:E=>{E.key==="Enter"&&!E.shiftKey&&!E.nativeEvent.isComposing&&(E.preventDefault(),y())},style:{flex:1,minWidth:0,resize:"vertical",padding:"8px 10px",borderRadius:8,border:`1px solid ${h.borderStrong}`,background:h.card,color:h.text,fontFamily:"inherit",fontSize:16,lineHeight:1.45}}),c.jsx("button",{onClick:y,disabled:!L,style:{padding:"10px 18px",borderRadius:8,border:"none",background:L?h.purple:h.borderStrong,color:"#fff",fontWeight:700,fontSize:14,cursor:L?"pointer":"not-allowed",fontFamily:"inherit"},children:"Ask"})]})]})}const Ve={type:{label:"TYPE IT",color:h.blue,verb:"Type this program yourself, then run it."},typeGaps:{label:"TYPE IT",color:h.blue,verb:"Type the missing ✎ lines yourself, then run it."},write:{label:"WRITE IT",color:h.green,verb:"Write the program from scratch."},fix:{label:"FIX IT",color:h.red,verb:"This code is broken. Run it, read the error, fix it."},complete:{label:"COMPLETE IT",color:h.purple,verb:"Fill in the missing part."},modify:{label:"MODIFY IT",color:h.orange,verb:"Change the working program to do something new."},make:{label:"MAKE IT",color:h.amber,verb:"Your own program, start to finish."},predict:{label:"TRACE IT",color:h.teal,verb:"Don't run it — read it the way Java would, then type exactly what it prints."}};function ui({run:e,onInput:t,live:n}){var o,i,l,s;return e?c.jsxs(c.Fragment,{children:[(e.stdout||e.waiting)&&c.jsxs("pre",{style:{margin:0,fontFamily:Z,fontSize:13.5,lineHeight:1.55,whiteSpace:"pre-wrap",color:h.termText},children:[e.stdout,e.waiting&&t&&c.jsx(Zn,{onSubmit:t})]}),e.waiting&&t&&c.jsx(Qn,{}),n&&c.jsx("pre",{"data-live":!0,style:{margin:0,fontFamily:Z,fontSize:13.5,lineHeight:1.55,whiteSpace:"pre-wrap",color:h.termText},children:n}),!e.stdout&&!n&&e.gui&&!e.waiting&&!e.error&&c.jsx("div",{style:{color:"#8EA0BF",fontFamily:Z,fontSize:13},children:"(nothing printed: look at your window below)"}),!e.stdout&&!e.gui&&!e.waiting&&!e.error&&!((o=e.images)!=null&&o.length)&&!((i=e.html)!=null&&i.length)&&c.jsx("div",{style:{color:"#8EA0BF",fontFamily:Z,fontSize:13},children:"(the program ran but printed nothing)"}),(l=e.images)==null?void 0:l.map((d,m)=>c.jsx("img",{alt:`plot ${m+1}`,src:`data:image/png;base64,${d}`,style:{maxWidth:"100%",background:"#fff",borderRadius:6,marginTop:8}},m)),(s=e.html)==null?void 0:s.map((d,m)=>c.jsx("iframe",{title:`interactive chart ${m+1}`,srcDoc:d,sandbox:"allow-scripts",style:{width:"100%",height:420,border:0,background:"#fff",borderRadius:6,marginTop:8}},`h${m}`)),e.error&&c.jsx("pre",{style:{margin:e.stdout?"8px 0 0":0,fontFamily:Z,fontSize:13,whiteSpace:"pre-wrap",color:h.termErr},children:e.error.type==="CompileError"?e.compileErrors.map(d=>`${e.className}.java:${d.line}: error: ${d.msg}`).join(`
`):e.trace||`Exception in thread "main" ${e.error.type}${e.error.line?` (line ${e.error.line})`:""}`})]}):c.jsx("div",{style:{color:"#8EA0BF",fontFamily:Z,fontSize:13},children:"Output appears here when you press ▶ Run."})}function Ct({c:e}){return c.jsxs("div",{style:{background:te(h.red,"10"),border:`1px solid ${te(h.red,"44")}`,borderRadius:10,padding:"12px 14px"},children:[c.jsxs("div",{style:{color:h.red,fontWeight:700,fontSize:14,marginBottom:4},children:["🩺 ",e.title]}),e.src&&c.jsxs("div",{style:{fontFamily:Z,fontSize:13,background:h.card,border:`1px solid ${h.border}`,borderRadius:6,padding:"4px 8px",margin:"6px 0",color:h.text},children:[c.jsxs("span",{style:{color:h.muted},children:["line ",e.line,": "]}),e.src]}),c.jsx("div",{style:{color:h.slate,fontSize:13.5,lineHeight:1.6},children:e.body}),e.tip&&c.jsxs("div",{style:{color:h.text,fontSize:13.5,marginTop:6},children:["👉 ",e.tip]})]})}const pi=6e4,mi=10;let zt=Date.now(),Tt=null;typeof window<"u"&&["keydown","pointerdown","pointermove","wheel","touchstart","scroll"].forEach(e=>window.addEventListener(e,()=>{zt=Date.now()},{passive:!0,capture:!0}));const Ot=()=>({secs:0,checks:0,runs:0,errors:[],lastFail:"",hints:0,solution:!1}),fi=e=>String(e??"").replace(/\s+/g," ").trim().slice(0,120);function gi({code:e,lines:t}){const n=new Set(t);return e.split(`
`).map((o,i)=>c.jsxs("div",{style:n.has(i+1)?{background:te(h.amber,"2E"),boxShadow:`inset 3px 0 0 ${h.amber}`,margin:"0 -12px",padding:"0 12px",fontWeight:600}:void 0,children:[o||" ",n.has(i+1)&&c.jsx("span",{style:{color:h.bronze,fontWeight:400},children:"   ✎"})]},i))}function Si({spec:e,solved:t=!1,onPass:n,onReport:o,storageKey:i,unitId:l,exam:s}){var oe,V,ye,re,lt,ct,dt,ht,ut;const d=(e.kind==="type"&&((oe=e.typeLines)!=null&&oe.length)?Ve.typeGaps:Ve[e.kind])||Ve.write,m=O.useMemo(()=>Zt(e),[e]),u=qt({unitId:s?"":l||"lesson",progId:e.id,starter:m,solved:t,oldKey:`fh-code:${i||e.id}`}),{code:b,setCode:x}=s||u,[k,F]=O.useState("idle"),[y,L]=O.useState(null),[E,D]=O.useState(""),[p,C]=O.useState(null),[j,T]=O.useState(null),[w,a]=O.useState(0),[r,g]=O.useState((s==null?void 0:s.hints)||0),[f,S]=O.useState(!1),v=_t();Vt();const[A,M]=O.useState(""),J=async()=>{const z=await ei(e.solution);M(z?"Copied ✓":"Copy did not work: select the code and press Ctrl+C"),setTimeout(()=>M(""),2500)},[R,H]=O.useState(t),Q=O.useRef([]),ne=O.useRef(null),I=O.useRef(0),B=O.useRef({}),W=O.useRef(Ot()),U=O.useRef(t),ee=O.useRef(o);ee.current=o,O.useEffect(()=>{var z;W.current.hints=Math.max(W.current.hints,r),(z=s==null?void 0:s.onHints)==null||z.call(s,r)},[r]),O.useEffect(()=>{f&&(W.current.solution=!0)},[f]),O.useEffect(()=>{const z=setInterval(()=>{!U.current&&Tt===B.current&&document.visibilityState==="visible"&&Date.now()-zt<pi&&(W.current.secs+=1)},1e3),K=()=>{var Te;const le=W.current;U.current||le.secs<mi&&!le.checks&&!le.runs||((Te=ee.current)==null||Te.call(ee,{...le,errors:[...new Set(le.errors)].slice(0,8),solved:!1}),W.current={...Ot(),hints:le.hints,solution:le.solution})},ae=()=>{document.visibilityState==="hidden"&&K()};return document.addEventListener("visibilitychange",ae),window.addEventListener("pagehide",K),()=>{clearInterval(z),document.removeEventListener("visibilitychange",ae),window.removeEventListener("pagehide",K),K()}},[]);const P=()=>{Tt=B.current};O.useEffect(()=>(it(),Cn(F)),[]),O.useEffect(()=>{H(z=>z||t),t&&(U.current=!0)},[t]);const Y=e.tests||[],de=((V=Y[0])==null?void 0:V.inputs)||[],fe=e.hints||[],Fe=!s&&e.solution&&(v||w>=Math.max(2,fe.length+1)),_=e.kind==="predict",se=!!e.gui&&!_,he=_n(se),Ae=async z=>{if(e.setup&&await Ie(e.setup.code,{timeoutMs:6e3}),!se)return Ie(b,{inputs:z,timeoutMs:e.timeoutMs||4e3,onPhase:D});he.watch(!1),await he.show();const K=await Mt(b,{inputs:z,timeoutMs:e.timeoutMs||2e4,onPhase:D,gui:se});return he.watch(!0),{...K,gui:se}},Se=O.useRef([]),Ee=async z=>{if(y)return;const K=typeof z=="string";Se.current=K?[...Se.current,z]:[],L("run"),T(null),ne.current=b,K?C(le=>Xn(le,z)):(I.current++,W.current.runs++);const ae=Gn(await Ae(Se.current));ae.error&&(Q.current.push(ae.error.type),W.current.errors.push(ae.error.type)),C(ae),L(null),D("")},N=async()=>{if(y)return;L("check"),I.current++,ne.current=b,se&&(he.watch(!1),await he.show());const{ok:z,items:K,coach:ae,first:le,errors:Te}=await Kn(e,b,{onPhase:D});if(Q.current.push(...Te),W.current.errors.push(...Te),C(le),T({ok:z,items:K,coach:ae}),L(null),D(""),z){if(!R){H(!0),U.current=!0;const ce=W.current,we=n==null?void 0:n({attempts:ce.checks+1,runs:ce.runs,errors:[...new Set(ce.errors)].slice(0,8),secs:ce.secs,hints:ce.hints,solution:ce.solution},b),pt=b;s||Promise.resolve(we).then(mt=>u.markSolved(pt,mt&&mt.programSaved),()=>u.markSolved(pt))}}else{W.current.checks++;const ce=K.find(we=>!we.ok);ce&&(W.current.lastFail=fi(ce.label+(ce.msg?": "+ce.msg:""))),a(we=>we+1),g(we=>Math.min(fe.length,Math.max(we,w)))}},$=O.useMemo(()=>p!=null&&p.error&&!j?Ze(p.error,b):null,[p,j]),q=(z,K="#fff",ae=!1)=>({padding:"10px 18px",borderRadius:8,border:"none",background:ae?h.borderStrong:z,color:K,fontWeight:700,fontSize:14,cursor:ae?"not-allowed":"pointer",fontFamily:"inherit"});return c.jsx("div",{onPointerDownCapture:P,onKeyDownCapture:P,onFocusCapture:P,style:{background:h.card,border:`1.5px solid ${R?te(h.green,"66"):h.border}`,borderRadius:14,padding:18,marginTop:18,boxShadow:"0 1px 0 rgba(22,41,74,.04)"},children:c.jsxs("div",{className:"fh-ex",children:[c.jsxs("div",{children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8,flexWrap:"wrap"},children:[c.jsx("span",{style:{fontFamily:ge,fontSize:11,letterSpacing:1.2,fontWeight:700,color:"#fff",background:d.color,padding:"3px 8px",borderRadius:5},children:d.label}),R&&c.jsx("span",{style:{fontSize:12,fontWeight:700,color:h.green},children:"✓ Solved"})]}),c.jsx("div",{style:{fontSize:17,fontWeight:700,color:h.text,marginBottom:6},children:e.title}),c.jsx("div",{style:{fontSize:13,color:h.muted,marginBottom:10},children:d.verb}),c.jsx("div",{style:{fontSize:14.5,color:h.slate,lineHeight:1.65},children:e.task}),(e.show||_)&&c.jsxs("div",{style:{marginTop:12},children:[c.jsx("div",{style:{fontFamily:ge,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:_?`TRACE THIS PROGRAM${(ye=e.inputs)!=null&&ye.length?` — THE USER TYPES ${e.inputs.map(z=>`"${z}"`).join(", ")}`:""}`:e.showLabel||((re=e.typeLines)!=null&&re.length?"TYPE THE ✎ LINES — DON'T COPY":"TYPE THIS — DON'T COPY")}),c.jsx("pre",{style:{margin:0,fontFamily:Z,fontSize:14,lineHeight:1.6,background:h.surface,border:`1px dashed ${h.borderStrong}`,borderRadius:8,padding:"10px 12px",color:h.text,userSelect:"none",whiteSpace:"pre-wrap",overflowWrap:"anywhere",fontVariantLigatures:"none"},children:_?e.code:(lt=e.typeLines)!=null&&lt.length?c.jsx(gi,{code:e.show,lines:e.typeLines}):e.show})]}),e.picture&&c.jsxs("div",{style:{marginTop:12},children:[c.jsx("div",{style:{fontFamily:ge,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:"WHAT YOUR WINDOW SHOULD LOOK LIKE"}),e.picture]}),((ct=Y[0])==null?void 0:ct.expect)!==void 0&&!((dt=Y[0])!=null&&dt.hidden)&&c.jsxs("div",{style:{marginTop:12},children:[c.jsxs("div",{style:{fontFamily:ge,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:[Y[0].look?"WHAT THE CHECKER SHOULD SEE":"EXPECTED OUTPUT",de.length?` (when the user types ${de.map(z=>`"${z}"`).join(", ")})`:""]}),c.jsx("pre",{style:{margin:0,fontFamily:Z,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.55,background:h.termBg,color:h.termText,borderRadius:8,padding:"10px 12px",whiteSpace:"pre-wrap"},children:me(Y[0].expect)||" "})]}),((ht=Y[0])==null?void 0:ht.expect)===void 0&&e.expectNote&&c.jsxs("div",{style:{marginTop:12},children:[c.jsx("div",{style:{fontFamily:ge,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:e.expectNote.label||"EXPECTED OUTPUT (ONE POSSIBLE ORDER: THREADS TAKE TURNS AS THE SCHEDULER DECIDES)"}),c.jsx("pre",{style:{margin:0,fontFamily:Z,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.55,background:h.termBg,color:h.termText,borderRadius:8,padding:"10px 12px",whiteSpace:"pre-wrap"},children:e.expectNote.sample}),e.expectNote.note&&c.jsx("div",{style:{fontSize:13,color:h.slate,marginTop:4},children:e.expectNote.note})]}),fe.length>0&&c.jsxs("div",{style:{marginTop:14},children:[fe.slice(0,r).map((z,K)=>c.jsxs("div",{style:{background:te(h.amber,"1A"),border:`1px solid ${te(h.amber,"66")}`,borderRadius:8,padding:"8px 12px",fontSize:13.5,color:h.text,marginBottom:6,lineHeight:1.55},children:["💡 ",c.jsxs("strong",{children:["Hint ",K+1,":"]})," ",z]},K)),r<fe.length&&c.jsx("button",{onClick:()=>g(z=>z+1),disabled:w===0&&I.current===0,style:{background:"none",border:"none",color:w===0&&I.current===0?h.muted:h.bronze,fontWeight:700,fontSize:13,cursor:"pointer",padding:0,fontFamily:"inherit"},children:w===0&&I.current===0?"💡 Hints unlock after your first try":`💡 I'm stuck — show hint ${r+1}`})]}),Fe&&!R&&c.jsx("div",{style:{marginTop:10},children:f?c.jsxs("div",{children:[v&&c.jsx(ft,{style:{marginTop:4}}),c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"6px 0 4px"},children:[c.jsx("div",{style:{fontFamily:ge,fontSize:10.5,letterSpacing:1.2,color:h.bronze},children:_?"WHAT JAVA PRINTS — FIND WHERE YOUR TRACE WENT WRONG, THEN TYPE IT":"ONE CORRECT SOLUTION — STUDY IT, THEN TYPE IT"}),v&&c.jsx("button",{onClick:J,"data-copy-solution":!0,style:{marginLeft:"auto",padding:"4px 10px",borderRadius:7,border:`1.5px solid ${h.green}`,background:h.green,color:"#fff",fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit"},children:"📋 Copy"})]}),A&&c.jsx("div",{role:"status",style:{fontSize:12.5,fontWeight:700,color:A.startsWith("Copied")?h.green:h.red,marginBottom:4},children:A}),c.jsx("pre",{"data-solution":!0,style:{margin:0,fontFamily:Z,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.6,background:h.surface,border:`1px dashed ${h.borderStrong}`,borderRadius:8,padding:"10px 12px",userSelect:v?"text":"none",cursor:v?"text":"default",whiteSpace:"pre-wrap",overflowWrap:"anywhere",color:h.text},children:e.solution})]}):c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[c.jsx("button",{onClick:()=>S(!0),style:{background:"none",border:"none",color:h.slate,fontSize:13,cursor:"pointer",textDecoration:"underline",padding:0,fontFamily:"inherit"},children:v&&w<Math.max(2,fe.length+1)?"Show solution":"Still stuck? Show one correct solution (you'll still type it)"}),v&&c.jsx(ft,{})]})})]}),c.jsxs("div",{style:{minWidth:0},children:[_&&c.jsx("div",{style:{fontFamily:ge,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:"YOUR PREDICTION — TYPE THE OUTPUT, LINE BY LINE"}),c.jsx(dn,{value:b,onChange:x,onRun:_?N:()=>Ee(),allowPaste:e.allowPaste||v,minLines:e.minLines||(_?4:6),members:!_&&un({unitId:l,exam:!!s,teacher:v})}),c.jsxs("div",{style:{display:"flex",gap:8,marginTop:10,flexWrap:"wrap",alignItems:"center"},children:[!_&&c.jsx("button",{onClick:()=>Ee(),disabled:!!y||k==="failed",style:q(h.navy,"#fff",!!y),children:y==="run"?"Running…":"▶ Run"}),c.jsx("button",{onClick:N,disabled:!!y||k==="failed",style:q(h.green,"#fff",!!y),children:y==="check"?"Checking…":_?"✓ Check my prediction":"✓ Check my answer"}),(e.starter!==void 0||((ut=e.typeLines)==null?void 0:ut.length))&&b!==m&&c.jsx("button",{onClick:()=>{x(m),C(null),T(null)},style:{...q("transparent",h.slate),border:`1px solid ${h.border}`,fontWeight:600},children:"↺ Reset"}),c.jsxs("span",{style:{fontSize:12,color:h.muted,marginLeft:"auto"},children:[k==="loading"&&!y&&"⏳ Starting Java (the first visit takes about 30 s)…",y&&k!=="ready"&&"⏳ Waiting for Java to start…",y&&k==="ready"&&se&&"⏳ Windows take a few seconds (longer the first time)…",k==="failed"&&c.jsx("span",{style:{color:h.red},children:"Java couldn't start — check your internet and reload."})]})]}),c.jsxs("div",{style:{marginTop:10,background:h.termBg,borderRadius:10,padding:"10px 14px",minHeight:70,maxHeight:340,overflow:"auto"},children:[c.jsx("div",{style:{fontFamily:ge,fontSize:10,letterSpacing:1.4,color:"#8EA0BF",marginBottom:6},children:_?"JAVA'S OUTPUT":p!=null&&p.looked?"WHAT THE CHECKER SAW":"OUTPUT"}),_&&!p?c.jsx("div",{style:{color:"#8EA0BF",fontFamily:Z,fontSize:13},children:"Java's real output appears here once your prediction is right."}):c.jsx(ui,{run:p,onInput:_?null:Ee,live:se?he.live:""})]}),se&&c.jsx(Vn,{win:he}),$&&c.jsx("div",{style:{marginTop:10},children:c.jsx(Ct,{c:$})}),j&&c.jsx("div",{style:{marginTop:10},children:j.ok?c.jsxs("div",{style:{background:te(h.green,"14"),border:`1.5px solid ${h.green}`,borderRadius:10,padding:"12px 14px",color:h.green,fontWeight:700,fontSize:14.5},children:["🎉 Correct! ",e.success||(_?"Your trace matches Java exactly.":"Every test passed."),u.available&&u.accountSolved&&c.jsx(Wt,{style:{marginTop:6}})]}):c.jsxs(c.Fragment,{children:[j.coach&&c.jsx(Ct,{c:j.coach}),c.jsx("div",{style:{marginTop:j.coach?8:0,background:h.surface,border:`1px solid ${h.border}`,borderRadius:10,padding:"10px 14px"},children:j.items.map((z,K)=>c.jsxs("div",{style:{fontSize:13.5,color:z.ok?h.green:h.red,padding:"3px 0",lineHeight:1.55},children:[z.ok?"✓":"✗"," ",c.jsx("strong",{children:z.label}),z.msg?c.jsxs("span",{style:{color:h.slate},children:[" — ",z.msg]}):""]},K))})]})}),ii({unitId:l,exam:s,spec:e,teacher:v})&&c.jsx(hi,{passed:R,getContext:()=>({spec:e,code:b,context:ai({spec:e,unitId:l,code:b,lastRun:p,verdict:j,changed:ne.current!==null&&ne.current!==b})})}),!s&&!(R&&(j!=null&&j.ok))&&c.jsx(qn,{prog:u,passed:R})]})]})})}export{Z as C,xi as F,ge as M,qn as R,Wt as S,h as T,Vn as W,Ie as a,dn as b,Ze as c,Et as d,Xn as e,Gn as f,Zn as g,Qn as h,ei as i,Si as j,vi as k,wi as l,un as m,me as n,Cn as o,On as p,Mt as r,Hn as s,te as t,_n as u,it as w};
