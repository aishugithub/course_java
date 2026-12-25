// ── What the library classes offer (for the member list, MemberList.jsx) ──
// Hand-written: only the classes this course uses, and for each one the members a
// beginner can use, most useful first. Read by javaMembers.js.
//
// WHEN A LESSON OR A LAB PROGRAM USES A NEW LIBRARY CLASS OR METHOD, ADD IT HERE
// (node tools/test-member-list.mjs lists what is missing).
//
// One class = one entry:   "Name<T> extends Parent, Interface": `lines`
// One line  = one member:  name(Type, Type) : ReturnType | plain-English meaning
//   no brackets = a field (a value, not a method)
//   static      = used on the class name (Math.max), not on an object
//   protected   = offered only after this. and super. inside a class that extends it
// Plain ASCII, short meanings: students read them on a projector.

export const CATALOGUE = {
  // ── java.lang ──
  "Object": `
    equals(Object) : boolean | is it equal to the other object? (same object, unless the class overrides it)
    toString() : String | the object as text; println uses it
    hashCode() : int | a number for the object, used by HashSet
    getClass() : Class | the class this object was made from
    protected clone() : Object | a copy of the object (the class must implement Cloneable)
  `,
  "Class": `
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
  `,
  "String extends Object, Comparable<String>": `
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
  `,
  "StringBuilder extends Object": `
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
  `,
  "Math extends Object": `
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
  `,
  "System extends Object": `
    static out : PrintStream | the screen: System.out.println(...)
    static in : InputStream | the keyboard: new Scanner(System.in)
    static err : PrintStream | the screen, for error messages
    static currentTimeMillis() : long | the time now, in milliseconds
    static nanoTime() : long | a very fine clock, to time a program
    static identityHashCode(Object) : int | the number Object's own hashCode() would give
    static exit(int) : void | stops the program (0 = all went well)
  `,
  "PrintStream extends Object": `
    println(String) : void | prints the text, then goes to a new line
    println(int) : void | prints a whole number, then goes to a new line
    println(double) : void | prints a decimal number, then goes to a new line
    println(Object) : void | prints the object's toString(), then goes to a new line
    println() : void | only goes to a new line
    print(String) : void | prints and stays on the same line
    print(int) : void | prints a whole number and stays on the same line
    printf(String, Object...) : PrintStream | prints with a pattern such as "%.2f"
  `,
  "InputStream extends Object": `
    read() : int | reads one byte, -1 at the end
    close() : void | closes it when you have finished
  `,
  "Number extends Object": `
    intValue() : int | the value as an int (a decimal part is cut off)
    longValue() : long | the value as a long (a decimal part is cut off)
    doubleValue() : double | the value as a double
  `,
  "Integer extends Number, Comparable<Integer>": `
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
  `,
  "Long extends Number, Comparable<Long>": `
    static parseLong(String) : long | text to long
    static valueOf(long) : Long | a long put in a Long object
    static MAX_VALUE : long | the largest long
    static MIN_VALUE : long | the smallest long
    longValue() : long | the long inside the object
    equals(Object) : boolean | same value? (use this, not ==)
    compareTo(Long) : int | negative = smaller, 0 = same, positive = larger
  `,
  "Double extends Number, Comparable<Double>": `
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
  `,
  "Character extends Object, Comparable<Character>": `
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
  `,
  "Boolean extends Object, Comparable<Boolean>": `
    static parseBoolean(String) : boolean | true only for the text "true" (capitals do not matter)
    static valueOf(boolean) : Boolean | a boolean put in a Boolean object
    static TRUE : Boolean | the object for true
    static FALSE : Boolean | the object for false
    booleanValue() : boolean | the boolean inside the object
    equals(Object) : boolean | same value?
  `,
  "Comparable<T>": `
    compareTo(T) : int | negative = smaller, 0 = same, positive = larger
  `,
  "Iterable<T>": `
    iterator() : Iterator<T> | walks from the first item to the last
    forEach(Consumer) : void | does something with every item
  `,
  "Iterator<E>": `
    hasNext() : boolean | is there another item?
    next() : E | moves on and gives the next item
    remove() : void | takes out the item that next() gave last
  `,
  "Runnable": `
    run() : void | the job the thread will do
  `,
  "Cloneable": ``,
  "AutoCloseable": `
    close() : void | closes it when you have finished
  `,
  "Thread extends Object, Runnable": `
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
  `,
  "State extends Object": `
    name() : String | the state's name
    static NEW : Thread.State | made, not started yet
    static RUNNABLE : Thread.State | running, or ready to run
    static BLOCKED : Thread.State | waiting for a lock
    static WAITING : Thread.State | waiting for another thread, no time limit
    static TIMED_WAITING : Thread.State | waiting with a time limit, such as sleep
    static TERMINATED : Thread.State | run() has ended
  `,

  // ── exceptions ──
  "Throwable extends Object": `
    getMessage() : String | the message that says what went wrong
    printStackTrace() : void | prints the error and the lines that led to it
    getCause() : Throwable | the exception behind this one, or null
    toString() : String | the exception's class name and its message
  `,
  "Exception extends Throwable": ``,
  "RuntimeException extends Exception": ``,
  "Error extends Throwable": ``,
  "ArithmeticException extends RuntimeException": ``,
  "NullPointerException extends RuntimeException": ``,
  "ClassCastException extends RuntimeException": ``,
  "IllegalArgumentException extends RuntimeException": ``,
  "IllegalStateException extends RuntimeException": ``,
  "NumberFormatException extends IllegalArgumentException": ``,
  "IndexOutOfBoundsException extends RuntimeException": ``,
  "ArrayIndexOutOfBoundsException extends IndexOutOfBoundsException": ``,
  "StringIndexOutOfBoundsException extends IndexOutOfBoundsException": ``,
  "NegativeArraySizeException extends RuntimeException": ``,
  "NoSuchElementException extends RuntimeException": ``,
  "InputMismatchException extends NoSuchElementException": ``,
  "InterruptedException extends Exception": ``,
  "CloneNotSupportedException extends Exception": ``,
  "ClassNotFoundException extends Exception": ``,
  "IOException extends Exception": ``,
  "FileNotFoundException extends IOException": ``,
  "EOFException extends IOException": ``,
  "NotSerializableException extends IOException": ``,
  "IllegalAccessException extends Exception": ``,
  "NoSuchMethodException extends Exception": ``,
  "NoSuchFieldException extends Exception": ``,
  "InvocationTargetException extends Exception": ``,

  // ── java.util ──
  "Scanner extends Object, AutoCloseable": `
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
  `,
  "Arrays extends Object": `
    static toString(int[]) : String | the array as text: [5, 2, 9] (works for every type of array)
    static sort(int[]) : void | puts the array in order, smallest first (works for other types too)
    static fill(int[], int) : void | puts the same value in every box
    static copyOf(int[], int) : int[] | a copy of the array with the length you ask for
    static equals(int[], int[]) : boolean | same length and same values?
    static deepToString(Object[]) : String | a 2-D array as text
    static binarySearch(int[], int) : int | finds a value fast (the array must be sorted first)
    static asList(Object...) : List | the items as a list of fixed size
    static stream(Object[]) : Stream | a stream of the items
  `,
  "Collection<E> extends Iterable<E>": `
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
  `,
  "List<E> extends Collection<E>": `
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
  `,
  "ArrayList<E> extends Object, List<E>": `
    toString() : String | the list as text: [5, 2, 9]
  `,
  "Queue<E> extends Collection<E>": `
    offer(E) : boolean | joins the queue
    poll() : E | takes out the one in front; null if the queue is empty
    peek() : E | looks at the one in front without taking it out; null if empty
    remove() : E | takes out the one in front; an exception if the queue is empty
  `,
  "Deque<E> extends Queue<E>": `
    push(E) : void | puts it on top of the stack (at the front)
    pop() : E | takes the top one off; an exception if there is none
    addFirst(E) : void | adds at the front
    addLast(E) : void | adds at the back
    peekFirst() : E | looks at the front one; null if empty
    peekLast() : E | looks at the back one; null if empty
    pollFirst() : E | takes out the front one; null if empty
    pollLast() : E | takes out the back one; null if empty
  `,
  "ArrayDeque<E> extends Object, Deque<E>": ``,
  "LinkedList<E> extends Object, List<E>, Deque<E>": `
    getFirst() : E | the first item
    getLast() : E | the last item
    removeFirst() : E | takes out the first item
    removeLast() : E | takes out the last item
  `,
  "PriorityQueue<E> extends Object, Queue<E>": ``,
  "Set<E> extends Collection<E>": `
    add(E) : boolean | puts the item in; false if an equal one is already there
    contains(Object) : boolean | is an equal item in the set?
    size() : int | how many different items
    remove(Object) : boolean | takes the item out
    isEmpty() : boolean | true when there are no items
    clear() : void | removes every item
    static of(E...) : Set<E> | a ready set that can never be changed
  `,
  "HashSet<E> extends Object, Set<E>": `
    toString() : String | the set as text (in no fixed order)
  `,
  "LinkedHashSet<E> extends HashSet<E>": ``,
  "TreeSet<E> extends Object, Set<E>": `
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
  `,
  "Collections extends Object": `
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
  `,
  "Random extends Object": `
    nextInt(int) : int | a random whole number from 0 up to, not including, this one
    nextDouble() : double | a random number from 0.0 up to, not including, 1.0
    nextBoolean() : boolean | true or false at random
  `,

  // ── java.math ──
  "BigDecimal extends Number, Comparable<BigDecimal>": `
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
  `,
  "BigInteger extends Number, Comparable<BigInteger>": `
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
  `,
  "RoundingMode extends Object": `
    static HALF_UP : RoundingMode | the nearest; exactly half goes up: 2.345 to 2.35
    static HALF_DOWN : RoundingMode | the nearest; exactly half goes down: 2.345 to 2.34
    static HALF_EVEN : RoundingMode | the nearest; exactly half goes to the even digit
    static DOWN : RoundingMode | just cuts the extra digits off
    static UP : RoundingMode | always away from zero
    static FLOOR : RoundingMode | always to the smaller number
    static CEILING : RoundingMode | always to the larger number
  `,
  "Map<K, V>": `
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
  `,
  "Entry<K, V>": `
    getKey() : K | the key of this pair
    getValue() : V | the value of this pair
    setValue(V) : V | changes the value of this pair in the map
  `,
  "HashMap<K, V> extends Object, Map<K, V>": ``,
  "LinkedHashMap<K, V> extends HashMap<K, V>": ``,
  "TreeMap<K, V> extends Object, Map<K, V>": `
    firstKey() : K | the smallest key
    lastKey() : K | the largest key
    floorKey(K) : K | this key, or the next smaller one
    ceilingKey(K) : K | this key, or the next larger one
  `,
  "Comparator<T>": `
    compare(T, T) : int | less than 0: the first comes first; more than 0: the second
    reversed() : Comparator<T> | the same order turned round
    thenComparing(Function) : Comparator<T> | what decides when the first rule says equal
    static comparing(Function) : Comparator | orders by the value this function gives
    static comparingInt(ToIntFunction) : Comparator | orders by the int this function gives
    static reverseOrder() : Comparator | largest first
    static naturalOrder() : Comparator | smallest first
  `,

  // ── java.util.function (Module 15) ──
  "Predicate<T>": `
    test(T) : boolean | does it pass?
    and(Predicate) : Predicate<T> | passes only if both tests pass
    or(Predicate) : Predicate<T> | passes if at least one test passes
    negate() : Predicate<T> | the opposite test
  `,
  "Function<T, R>": `
    apply(T) : R | gives the changed value
    andThen(Function) : Function<T, Object> | first this one, then the other
  `,
  "BiFunction<T, U, R>": `
    apply(T, U) : R | gives the result for the two values
  `,
  "UnaryOperator<T> extends Function<T, T>": ``,
  "BinaryOperator<T> extends BiFunction<T, T, T>": ``,
  "ToIntFunction<T>": `
    applyAsInt(T) : int | gives the int for this value
  `,
  "Consumer<T>": `
    accept(T) : void | does its work with this value
  `,
  "BiConsumer<T, U>": `
    accept(T, U) : void | does its work with these two values
  `,
  "Supplier<T>": `
    get() : T | gives a value
  `,

  // ── java.util.stream (Module 15) ──
  "Stream<T>": `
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
  `,
  "IntStream": `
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
  `,
  "Collectors extends Object": `
    static toList() : Collector | gathers the items in a list
    static toSet() : Collector | gathers the items in a set
    static joining(String) : Collector | joins texts with this between them
    static groupingBy(Function) : Collector | a map: each group with the list of its items
    static groupingBy(Function, Collector) : Collector | a map: each group with what the second Collector makes of it
    static groupingBy(Function, Supplier, Collector) : Collector | the same, in the kind of map you choose
    static counting() : Collector | how many items
    static summingInt(ToIntFunction) : Collector | adds up one int of every item
    static averagingInt(ToIntFunction) : Collector | the average of one int of every item
  `,
  "Collector": ``,
  "Optional<T> extends Object": `
    isPresent() : boolean | is there a value in the box?
    isEmpty() : boolean | is the box empty?
    get() : T | the value; an exception if the box is empty
    orElse(T) : T | the value, or this one if the box is empty
    map(Function) : Optional | changes the value, if there is one
    ifPresent(Consumer) : void | does something with the value, if there is one
  `,
  "OptionalDouble extends Object": `
    isPresent() : boolean | is there a value in the box?
    getAsDouble() : double | the value; an exception if the box is empty
    orElse(double) : double | the value, or this one if the box is empty
  `,
  "OptionalInt extends Object": `
    isPresent() : boolean | is there a value in the box?
    getAsInt() : int | the value; an exception if the box is empty
    orElse(int) : int | the value, or this one if the box is empty
  `,

  // ── java.time (Module 15) ──
  "LocalDate extends Object, Comparable<LocalDate>": `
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
  `,
  "DayOfWeek extends Object, Comparable<DayOfWeek>": `
    static SATURDAY : DayOfWeek | Saturday
    static SUNDAY : DayOfWeek | Sunday
    static MONDAY : DayOfWeek | Monday
    getValue() : int | 1 for Monday up to 7 for Sunday
  `,
  "Month extends Object, Comparable<Month>": `
    getValue() : int | 1 for January up to 12 for December
  `,
  "Period extends Object": `
    static between(LocalDate, LocalDate) : Period | the time between two dates in years, months and days
    getYears() : int | the full years
    getMonths() : int | the months left over
    getDays() : int | the days left over
  `,
  "ChronoUnit extends Object": `
    static DAYS : ChronoUnit | counts in days
    static WEEKS : ChronoUnit | counts in weeks
    between(LocalDate, LocalDate) : long | how many full units from the first date to the second
  `,
  "DateTimeFormatter extends Object": `
    static ofPattern(String) : DateTimeFormatter | a format such as dd/MM/yyyy
  `,

  // ── java.util.concurrent ──
  "AtomicInteger extends Number": `
    get() : int | the value now
    set(int) : void | stores a new value
    incrementAndGet() : int | adds 1 and gives the new value, safely between threads
    getAndIncrement() : int | adds 1 and gives the old value, safely between threads
    addAndGet(int) : int | adds that many and gives the new value
    compareAndSet(int, int) : boolean | if it is the first value, makes it the second
  `,
  "Callable<V>": `
    call() : V | the job; gives back an answer
  `,
  "Future<V>": `
    get() : V | waits until the job has finished, then gives its answer
    isDone() : boolean | is the answer ready?
  `,
  "Executors extends Object": `
    static newFixedThreadPool(int) : ExecutorService | a team of that many threads
  `,
  "ExecutorService": `
    submit(Callable<V>) : Future<V> | hands in a job, gives a receipt for its answer
    shutdown() : void | no more jobs; the threads end when the work is done
  `,
  "ReentrantLock extends Object": `
    lock() : void | takes the lock; waits if another thread has it
    unlock() : void | gives the lock back (write it in finally)
    tryLock() : boolean | takes the lock only if it is free now; false if it is not
    tryLock(long, TimeUnit) : boolean | waits for the lock at most this long
    isLocked() : boolean | does any thread hold it?
    isHeldByCurrentThread() : boolean | does this thread hold it?
    getHoldCount() : int | how many times this thread has taken it
  `,
  "TimeUnit extends Object": `
    static MILLISECONDS : TimeUnit | thousandths of a second
    static SECONDS : TimeUnit | seconds
    static MINUTES : TimeUnit | minutes
    sleep(long) : void | this thread pauses for that long
  `,

  // ── java.io (files and serialization) ──
  "File extends Object, Comparable<File>": `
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
  `,
  "Writer extends Object, AutoCloseable": `
    write(String) : void | writes the text, with no new line after it
    write(int) : void | writes one character
    flush() : void | sends out what is still waiting to be written
    close() : void | writes what is waiting, then closes the file
  `,
  "FileWriter extends Writer": ``,
  "BufferedWriter extends Writer": `
    newLine() : void | starts a new line
  `,
  "PrintWriter extends Writer": `
    println(String) : void | writes the text and a new line, as System.out does
    println() : void | writes only a new line
    print(String) : void | writes the text and stays on the line
    printf(String, Object...) : PrintWriter | writes text with %d, %s and %.2f filled in
  `,
  "Reader extends Object, AutoCloseable": `
    read() : int | the next character as a number, -1 at the end
    close() : void | closes the file
  `,
  "FileReader extends Reader": ``,
  "BufferedReader extends Reader": `
    readLine() : String | the next line, null at the end of the file
  `,
  "Serializable": ``,
  "OutputStream extends Object, AutoCloseable": `
    write(int) : void | writes one byte
    flush() : void | sends out what is still waiting to be written
    close() : void | closes it when you have finished
  `,
  "FileOutputStream extends OutputStream": ``,
  "FileInputStream extends InputStream": ``,
  "ByteArrayOutputStream extends OutputStream": `
    toByteArray() : byte[] | the bytes collected so far
    size() : int | how many bytes
  `,
  "ByteArrayInputStream extends InputStream": ``,
  "ObjectOutputStream extends OutputStream": `
    writeObject(Object) : void | saves a whole object (its class must be Serializable)
    writeInt(int) : void | saves an int
    writeDouble(double) : void | saves a double
  `,
  "ObjectInputStream extends InputStream": `
    readObject() : Object | reads an object back; cast it to its class
    readInt() : int | reads an int back
    readDouble() : double | reads a double back
  `,

  // ── java.lang.reflect ──
  "Field extends Object": `
    getName() : String | the field's name
    getType() : Class | the field's type
    get(Object) : Object | the value of this field in that object
    getInt(Object) : int | the value of this int field in that object
    set(Object, Object) : void | puts a new value in this field of that object
    getModifiers() : int | public, private, static ... as a number for Modifier.toString
    setAccessible(boolean) : void | true opens a private field to this program
  `,
  "Method extends Object": `
    getName() : String | the method's name
    getReturnType() : Class | the type it gives back
    getParameterCount() : int | how many parameters it has
    isAnnotationPresent(Class) : boolean | does it carry this label, such as @Test?
    invoke(Object, Object...) : Object | calls the method on that object with these values
    getModifiers() : int | public, private, static ... as a number for Modifier.toString
    setAccessible(boolean) : void | true opens a private method to this program
  `,
  "Constructor extends Object": `
    newInstance(Object...) : Object | makes an object with this constructor
    getParameterCount() : int | how many parameters it has
    setAccessible(boolean) : void | true opens a private constructor to this program
  `,
  "RetentionPolicy extends Object": `
    static RUNTIME : RetentionPolicy | keep the label while the program runs, so reflection can see it
    static CLASS : RetentionPolicy | keep it in the .class file only
    static SOURCE : RetentionPolicy | the compiler reads it, then drops it
  `,
  "Modifier extends Object": `
    static toString(int) : String | the words, such as private static
    static isPrivate(int) : boolean | is it private?
    static isPublic(int) : boolean | is it public?
    static isStatic(int) : boolean | is it static?
  `,

  // ── Swing and AWT (Module 13, lab experiments 9 and 10) ──
  "Component extends Object": `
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
  `,
  "Container extends Component": `
    add(Component) : Component | puts a part inside
    add(Component, Object) : void | puts a part in a place, such as BorderLayout.CENTER
    setLayout(LayoutManager) : void | how the parts inside are arranged
    remove(Component) : void | takes a part out
    removeAll() : void | takes every part out
    getComponentCount() : int | how many parts are inside
    getComponent(int) : Component | the part at that position (the first is 0)
  `,
  "JComponent extends Container": `
    setBorder(Border) : void | the edge or empty space around it
    setOpaque(boolean) : void | true = its background colour is painted
    setToolTipText(String) : void | a small note when the mouse rests on it
    paintComponent(Graphics) : void | Swing calls this to draw the part; override it to draw yourself
  `,
  "JPanel extends JComponent": ``,
  "JFrame extends Container": `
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
  `,
  "JLabel extends JComponent": `
    setText(String) : void | changes the text it shows
    getText() : String | the text it shows now
    setHorizontalAlignment(int) : void | left, centre or right, such as JLabel.CENTER
    static CENTER : int | text in the middle
    static LEFT : int | text on the left
    static RIGHT : int | text on the right
  `,
  "JTextField extends JComponent": `
    getText() : String | what the user typed (always text)
    setText(String) : void | puts text in the box
    setEditable(boolean) : void | can the user type in it?
    addActionListener(ActionListener) : void | who is told when Enter is pressed in it
    setColumns(int) : void | how wide the box is
  `,
  "AbstractButton extends JComponent": `
    addActionListener(ActionListener) : void | who is told when it is clicked
    setText(String) : void | changes the words on it
    getText() : String | the words on it
    isSelected() : boolean | is it ticked?
    setSelected(boolean) : void | ticks it or clears the tick
  `,
  "JButton extends AbstractButton": ``,
  "JCheckBox extends AbstractButton": ``,
  "JRadioButton extends AbstractButton": ``,
  "JComboBox<E> extends JComponent": `
    getSelectedIndex() : int | the position of the chosen item (the first is 0)
    getSelectedItem() : Object | the chosen item; cast it to its type
    setSelectedIndex(int) : void | chooses the item at that position
    setSelectedItem(Object) : void | chooses this item
    addItem(E) : void | adds a choice to the list
    getItemCount() : int | how many choices
    addActionListener(ActionListener) : void | who is told when the choice changes
  `,
  "ActionListener": `
    actionPerformed(ActionEvent) : void | Java calls this when the user acts
  `,
  "ActionEvent extends Object": `
    getSource() : Object | the part that was used (the button, for example)
    getActionCommand() : String | the text of the button that was used
  `,
  "Color extends Object": `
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
  `,
  "Font extends Object": `
    static PLAIN : int | ordinary letters
    static BOLD : int | thick letters
    static ITALIC : int | slanting letters
    getName() : String | the name of the font
    getSize() : int | its size in points
    getStyle() : int | PLAIN, BOLD, ITALIC or BOLD + ITALIC
    isBold() : boolean | is it bold?
    isItalic() : boolean | is it italic?
    deriveFont(float) : Font | the same font in another size
  `,
  "Dimension extends Object": `
    width : int | the width in pixels
    height : int | the height in pixels
  `,
  "LayoutManager": ``,
  "BorderLayout extends Object, LayoutManager": `
    static CENTER : String | the middle, which takes the space left over
    static NORTH : String | along the top
    static SOUTH : String | along the bottom
    static EAST : String | the right side
    static WEST : String | the left side
  `,
  "GridLayout extends Object, LayoutManager": ``,
  "FlowLayout extends Object, LayoutManager": `
    static CENTER : int | parts in the middle of the row
    static LEFT : int | parts from the left
    static RIGHT : int | parts from the right
  `,
  "BorderFactory extends Object": `
    static createEmptyBorder(int, int, int, int) : Border | empty space: top, left, bottom, right
    static createLineBorder(Color) : Border | a thin line in this colour
    static createLineBorder(Color, int) : Border | a line in this colour and thickness
    static createTitledBorder(String) : Border | a line with a title in it
  `,
  "Graphics extends Object": `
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
  `,
  "Graphics2D extends Graphics": `
    setStroke(Stroke) : void | how thick the lines are, such as new BasicStroke(5)
    rotate(double) : void | turns everything drawn after this (in radians)
  `,
  "MouseEvent extends Object": `
    getX() : int | how far from the left edge the mouse was
    getY() : int | how far from the top edge the mouse was
    getButton() : int | which button: 1 left, 2 middle, 3 right
    getClickCount() : int | 2 for a double click
    getSource() : Object | the part the mouse was on
  `,
  "KeyEvent extends Object": `
    getKeyCode() : int | the number of the key, such as KeyEvent.VK_LEFT
    getKeyChar() : char | the character the key types
    getSource() : Object | the part that has the keyboard
    static VK_LEFT : int | the left arrow key
    static VK_RIGHT : int | the right arrow key
    static VK_UP : int | the up arrow key
    static VK_DOWN : int | the down arrow key
    static VK_SPACE : int | the space bar
    static VK_ENTER : int | the Enter key
  `,
  "MouseListener": ``,
  "MouseMotionListener": ``,
  "KeyListener": ``,
  "MouseAdapter extends Object, MouseListener, MouseMotionListener": ``,
  "KeyAdapter extends Object, KeyListener": ``,
  "Rectangle extends Object": `
    x : int | its left edge
    y : int | its top edge
    width : int | how wide it is
    height : int | how high it is
    contains(int, int) : boolean | is the point x, y inside it?
    intersects(Rectangle) : boolean | do the two boxes overlap?
  `,
  "Timer extends Object": `
    start() : void | begins to call its listener again and again
    stop() : void | stops calling
    isRunning() : boolean | is it working now?
    setDelay(int) : void | how many milliseconds between two calls
  `,
  "SwingUtilities extends Object": `
    static invokeLater(Runnable) : void | runs the job on the thread that draws the window
  `,
};
