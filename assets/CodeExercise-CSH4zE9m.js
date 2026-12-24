const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MemberList-Ty-g5FRR.js","assets/index-Np51j4lV.js","assets/index-Ds2urtpT.css","assets/programs-CtvFalFC.js"])))=>i.map(i=>d[i]);
import{r as L,j as c,_ as Lt,u as Rt,T as ct}from"./index-Np51j4lV.js";import{s as Nt,u as $t}from"./programs-CtvFalFC.js";const h={bg:"#F1EEE6",surface:"#FBF9F4",card:"#FFFFFF",deep:"#EDE8DC",border:"#E7E0D2",borderStrong:"#D6CCB8",text:"#16294A",slate:"#40506A",muted:"#7A879B",navy:"#16294A",amber:"#E7A13E",bronze:"#B08343",blue:"#2B5FB3",green:"#1F7A4D",red:"#B0322F",orange:"#B0651F",purple:"#6B4FA8",teal:"#0E7C86",yellow:"#9A6B00",codeBg:"#FFFDF8",gutter:"#F5F1E8",kw:"#7A3E9D",str:"#1F7A4D",num:"#B0651F",com:"#8A97AB",fn:"#2B5FB3",termBg:"#16294A",termText:"#E7EAF0",termErr:"#FFA195",termIn:"#F0B860"},Yn="'Space Grotesk', system-ui, sans-serif",me="'Space Mono', ui-monospace, Consolas, monospace",X="ui-monospace, 'Cascadia Code', Consolas, 'Space Mono', monospace",ue=(e,t="18")=>e+t,Dt="// ✎",Ae=/^(\s*)\/\/ ✎.*$/;function Mt(e,t){const n=new Set(t);return e.split(`
`).map((s,a)=>n.has(a+1)?`${s.match(/^ */)[0]}${Dt} type line ${a+1} here`:s).join(`
`)}function Wt(e){var t;return(t=e.typeLines)!=null&&t.length&&e.show?Mt(e.show,e.typeLines):e.starter??""}const Jt={Object:`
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
  `,"Iterable<T>":"",Runnable:`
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
  `,"Collection<E> extends Iterable<E>":`
    size() : int | how many items are in it
    isEmpty() : boolean | true when there are no items
    contains(Object) : boolean | is this item in it?
    add(E) : boolean | puts an item in
    clear() : void | removes every item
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
  `,"ArrayList<E> extends Object, List<E>":`
    toString() : String | the list as text: [5, 2, 9]
  `,"Set<E> extends Collection<E>":`
    add(E) : boolean | puts the item in; false if an equal one is already there
    contains(Object) : boolean | is an equal item in the set?
    size() : int | how many different items
    remove(Object) : boolean | takes the item out
    isEmpty() : boolean | true when there are no items
    clear() : void | removes every item
  `,"HashSet<E> extends Object, Set<E>":`
    toString() : String | the set as text (in no fixed order)
  `,"Collections extends Object":`
    static sort(List) : void | puts the list in order, smallest first
    static max(Collection) : Object | the largest item
    static min(Collection) : Object | the smallest item
    static reverse(List) : void | turns the list back to front
    static swap(List, int, int) : void | swaps the items at two indexes
    static shuffle(List) : void | mixes the list in random order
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
  `,"HashMap<K, V> extends Object":`
    put(K, V) : V | stores the value under that key (an old value is replaced)
    get(Object) : V | the value under that key, null if there is none
    getOrDefault(Object, V) : V | the value under that key, or the second one if there is none
    containsKey(Object) : boolean | is there such a key?
    remove(Object) : V | takes the key and its value out
    size() : int | how many pairs
    isEmpty() : boolean | no pairs at all?
    keySet() : Set<K> | all the keys, for a for-each loop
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
  `},Xe=new Set("byte short int long float double boolean char void".split(" ")),ve=new Set("public private protected static final abstract synchronized transient volatile native default strictfp".split(" ")),zt=new Set("assert break case catch class continue do else enum extends finally for if implements import instanceof interface new package return super switch this throw throws try while true false null".split(" ")),dt=/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\d[\w]*(?:\.\d\w*|\.(?![\w.]))?)|([A-Za-z_$][\w$]*)|(->|\S)/g;function St(e){const t=[],n=[];dt.lastIndex=0;let s;for(;s=dt.exec(e);){const a=s.index,l=a+s[0].length,r=s[0];s[1]?n.push({s:a,e:r.startsWith("//")||!r.endsWith("*/")||r.length<4?l+1:l}):(s[2]&&n.push({s:a,e:r.length>1&&r.endsWith(r[0])?l:l+1}),s[3]&&n.push({s:a,e:l+1}),t.push({t:r,s:a,e:l,k:s[2]?r[0]==='"'?"str":"chr":s[3]?"num":s[4]?"id":"sym"}))}return{toks:t,quiet:n}}const G=(e,t=[],n=0,s=e)=>({name:e,args:t,dims:n,full:s}),je=G("Object"),q=e=>e&&e.k==="id"&&!zt.has(e.t)&&!ve.has(e.t);function ie(e,t){var r,d,f,p,b,k,C,A,y,F,R;if(!q(e[t]))return null;let n=e[t].t,s=n,a=[];for(t++;((r=e[t])==null?void 0:r.t)==="."&&q(e[t+1])&&!Xe.has(s);)s=e[t+1].t,n+="."+s,t+=2;if(((d=e[t])==null?void 0:d.t)==="<"){for(t++;e[t]&&e[t].t!==">";){if(e[t].t===","){t++;continue}if(e[t].t==="?"){if(t++,((f=e[t])==null?void 0:f.t)==="extends"||((p=e[t])==null?void 0:p.t)==="super"){const g=ie(e,t+1);if(!g)return null;a.push(g[0]),t=g[1]}else a.push(je);continue}const W=ie(e,t);if(!W)return null;if(a.push(W[0]),t=W[1],((b=e[t])==null?void 0:b.t)==="extends"){const g=ie(e,t+1);if(!g)return null;t=g[1]}}if(((k=e[t])==null?void 0:k.t)!==">")return null;t++}let l=0;for(;((C=e[t])==null?void 0:C.t)==="["&&((A=e[t+1])==null?void 0:A.t)==="]";)l++,t+=2;return((y=e[t])==null?void 0:y.t)==="."&&((F=e[t+1])==null?void 0:F.t)==="."&&((R=e[t+2])==null?void 0:R.t)==="."?[{...G(s,a,l+1,n),many:!0},t+3]:[G(s,a,l,n),t]}const de=e=>(e.args.length?`${e.full}<${e.args.map(de).join(", ")}>`:e.full)+(e.many?"[]".repeat(e.dims-1)+"...":"[]".repeat(e.dims));function fe(e,t){if(t&&Object.hasOwn(t,e.name)){const n=t[e.name];return{...n,dims:n.dims+e.dims,many:e.many}}return e.args.length?{...e,args:e.args.map(n=>fe(n,t))}:e}const Ue=(e,t)=>Object.fromEntries(e.map((n,s)=>[n,t[s]||je])),Le=e=>{var t;return((t=ie(St(e).toks,0))==null?void 0:t[0])||je},Re=e=>{const t=[];let n=0,s="";for(const a of e)a==="<"&&n++,a===">"&&n--,a===","&&!n?(t.push(s.trim()),s=""):s+=a;return s.trim()&&t.push(s.trim()),t};let Ce=null;function Ne(){if(Ce)return Ce;Ce=new Map;for(const[e,t]of Object.entries(Jt)){const[,n,s,a]=e.match(/^(\w+)(?:<([^>]*)>)?(?:\s+extends\s+(.*))?$/),l=t.split(`
`).map(r=>r.trim()).filter(Boolean).map(r=>{const[,d,f,p,b,k]=r.match(/^((?:static |protected )*)(\w+)(?:\(([^)]*)\))? : (\S.*?) \| (.+)$/)||(()=>{throw new Error(`javaCatalogue.js, ${n}: cannot read "${r}"`)})();return{kind:p===void 0?"field":"method",name:f,type:Le(b),note:k,params:p===void 0?null:Re(p).map(C=>({type:Le(C),name:""})),isStatic:d.includes("static"),access:d.includes("protected")?"protected":"public"}});Ce.set(n,{name:n,lib:!0,generics:s?Re(s):[],supers:a?Re(a).map(Le):[],members:l})}return Ce}function Pt(e){const{toks:t,quiet:n}=St(e),s=i=>e.lastIndexOf(`
`,i-1)+1,a=i=>{const o=s(i);return e.slice(o,i).match(/^\s*/)[0].length},l=i=>!e.slice(s(i.s),i.s).trim(),r=new Array(t.length).fill(-1);{const i=[];t.forEach((o,u)=>{var m;if(o.k==="sym")if(o.t==="("||o.t==="[")i.push(u);else if(o.t===")"||o.t==="]"){const v=i[i.length-1];v!==void 0&&t[v].t===(o.t===")"?"(":"[")&&(r[v]=u,r[u]=v,i.pop())}else(o.t==="}"||o.t===";"&&i.length&&!["for","try"].includes((m=t[i[i.length-1]-1])==null?void 0:m.t))&&(i.some(v=>t.slice(v,u).some(x=>x.t==="{"))||(i.length=0))})}const f=t.filter(i=>i.k==="sym"&&i.t==="{").length!==t.filter(i=>i.k==="sym"&&i.t==="}").length,p={open:-1,close:t.length,parent:null,kids:[]},b=new Array(t.length),k=[];let C=p;const A=i=>{C.close=i,C=C.parent};t.forEach((i,o)=>{if(f&&C!==p&&i.t==="class"&&a(i.s)===0){let u=o;for(;u>0&&ve.has(t[u-1].t);)u--;if(l(t[u])&&t[u].s===s(t[u].s))for(;C!==p;)A(u)}if(i.k==="sym"&&i.t==="}"){if(C===p){b[o]=p;return}if(f&&l(i)){const u=a(i.s);if(u>C.indent){b[o]=C;return}for(;C.parent!==p&&C.indent>u;)A(o)}A(o),b[o]=C;return}if(b[o]=C,i.k==="sym"&&i.t==="{"){const u={open:o,close:t.length,parent:C,kids:[],indent:a(i.s)};C.kids.push(u),k.push(u),C=u}});const y=[];t.forEach((i,o)=>{var v,x,B;if(i.k!=="id"||!["class","interface","enum"].includes(i.t)||((v=t[o-1])==null?void 0:v.t)==="."||!q(t[o+1]))return;const u={name:t[o+1].t,kind:i.t,generics:[],supers:[],members:[],outer:null,block:null,isStatic:!1,access:"package"};for(let I=o-1;I>=0&&ve.has(t[I].t);I--)t[I].t==="static"&&(u.isStatic=!0),["private","public","protected"].includes(t[I].t)&&(u.access=t[I].t);let m=o+2;if(((x=t[m])==null?void 0:x.t)==="<"){const I=ie(t,o+1);I&&(u.generics=I[0].args.map(J=>J.name),m=I[1])}for(;t[m]&&(t[m].t==="extends"||t[m].t==="implements"||t[m].t===",");){const I=ie(t,m+1);if(!I)break;u.supers.push(I[0]),m=I[1]}((B=t[m])==null?void 0:B.t)==="{"&&(u.block=k.find(I=>I.open===m)),u.block&&(u.block.cls=u),y.push(u)}),k.forEach(i=>{var v,x;if(i.cls||((v=t[i.open-1])==null?void 0:v.t)!==")"||r[i.open-1]<0)return;let o=r[i.open-1]-1,u=o;for(;u>0&&t[u].t!=="new"&&o-u<12&&!["(",")",";","{","}"].includes(t[u].t);)u--;const m=((x=t[u])==null?void 0:x.t)==="new"&&ie(t,u+1);m&&m[1]===o+1&&(i.cls={name:"",kind:"class",generics:[],supers:[m[0]],members:[],outer:null,block:i,access:"package"},y.push(i.cls))});const F=i=>{for(;i&&!i.cls;)i=i.parent;return i?i.cls:null};y.forEach(i=>{i.block&&(i.outer=F(i.block.parent))});const R=[],W=i=>{var u;const o=t[i-1];return!o||o.t==="@"?!o:(o.k==="sym"?[";","{","}","(",",",")",":",">"].includes(o.t):ve.has(o.t)||o.t==="instanceof"||o.t==="else"||o.t==="do")||((u=t[i-2])==null?void 0:u.t)==="@"?!0:l(t[i])&&o.t!=="."&&o.t!=="new"&&o.t!=="return"},g=i=>{const o=b[i];for(;i<o.close&&!(b[i]===o&&t[i].t===";");)i++;return i},j=i=>{var m;let o=r[i]<0?i:r[i]+1;if(((m=t[o])==null?void 0:m.t)==="throws")for(;t[o]&&t[o].t!=="{"&&t[o].t!==";";)o++;const u=k.find(v=>v.open===o);return u?u.close:g(Math.min(o,t.length-1))},S=new Array(t.length).fill(-1);{const i=[];t.forEach((o,u)=>{for(;i.length&&r[i[i.length-1]]<u;)i.pop();i.length&&(S[u]=i[i.length-1]),(o.t==="("||o.t==="[")&&o.k==="sym"&&r[u]>u&&i.push(u)}),t.forEach((o,u)=>{S[u]>=0&&b[u].open>S[u]&&(S[u]=-1)})}let E=-1;t.forEach((i,o)=>{var P,Z,N,ee,Q,Oe,U,oe,ce,Ie,ye,xe,Ee;if(i.t==="->"){const D=((P=t[o-1])==null?void 0:P.t)===")"&&r[o-1]>=0?t.slice(r[o-1]+1,o-1).filter(q):q(t[o-1])?[t[o-1]]:[],$=k.find(K=>K.open===o+1),Y=$?$.close:S[o]>=0?r[S[o]]:g(o);D.length>1&&!t.slice(r[o-1]+1,o-1).some(K=>K.t===",")||D.forEach(K=>R.push({name:K.t,type:null,from:o,to:Y}));return}if(o<E||!q(i)||!W(o))return;let u=o,m=[];if(((Z=t[o-1])==null?void 0:Z.t)===">"){let D=o-1,$=0;for(;D>0&&![";","{","}","("].includes(t[D].t);D--)if(t[D].t===">")$++;else if(t[D].t==="<"&&--$===0)break;if(t[D].t!=="<"||!(ve.has((N=t[D-1])==null?void 0:N.t)||[";","{","}"].includes((ee=t[D-1])==null?void 0:ee.t)))return;m=t.slice(D+1,o-1).filter((Y,te)=>q(Y)&&["<",","].includes(t[D+te].t)&&(te===0||t[D+te].t===",")).map(Y=>Y.t),u=D}const v=ie(t,o);if(!v||!q(t[v[1]])||Xe.has(t[v[1]].t))return;const[x,B]=v;if(e.slice(t[B-1].e,t[B].s).includes(`
`))return;const I=b[o],J=S[o],_=[];for(let D=u-1;D>=0&&ve.has(t[D].t);D--)_.push(t[D].t);const V=F(I),pe=(V==null?void 0:V.kind)==="interface",ae=_.find(D=>["private","public","protected"].includes(D))||(pe?"public":"package");if(((Q=t[B+1])==null?void 0:Q.t)==="("){const D=r[B+1],$=D>=0?(Oe=t[D+1])==null?void 0:Oe.t:null;if(!(_.length||J<0&&($==="{"||$==="throws"||pe&&I===(V==null?void 0:V.block)))||!V||x.name==="var")return;const te=[];let K=B+2;for(;D>=0&&K<D;){if(t[K].t===","||t[K].t==="final"){K++;continue}const se=ie(t,K);if(!se||!q(t[se[1]])){K++;continue}te.push({type:se[0],name:t[se[1]].t}),K=se[1]+1}const be=Ue(m,[]);V.members.push({kind:"method",name:t[B].t,type:fe(x,be),params:te.map(se=>({...se,type:fe(se.type,be)})),isStatic:_.includes("static"),access:ae,note:"",at:B});return}if(x.name==="void"||J>=0&&t[J].t==="[")return;const O=J<0&&V&&(I===V.block||_.some(D=>D!=="final")),T=J>=0?j(J):I.close;let z=B;for(;q(t[z]);){let D=0,$=z+1;for(;((U=t[$])==null?void 0:U.t)==="["&&((oe=t[$+1])==null?void 0:oe.t)==="]";)D++,$+=2;const Y={name:t[z].t,type:{...x,dims:x.dims+D},from:z,to:T};if(x.name==="var"&&(Y.type=null,((ce=t[$])==null?void 0:ce.t)==="="?Y.init=[$+1,g($)]:((Ie=t[$])==null?void 0:Ie.t)===":"&&(Y.each=[$+1,J>=0?r[J]:$+1])),O?V.members.push({kind:"field",name:Y.name,type:Y.type,isStatic:_.includes("static")||pe,access:ae,note:"",at:z}):R.push(Y),J>=0&&((ye=t[J-1])==null?void 0:ye.t)!=="for")break;const te=b[$];for(;t[$]&&![",",";",")",":"].includes(t[$].t)||t[$]&&b[$]!==te;)r[$]>$&&($=r[$]),$++;if(((xe=t[$])==null?void 0:xe.t)!==","||t.slice(z,$).some((K,be)=>K.t==="("&&r[z+be]<0)||!["=",",",";","["].includes((Ee=t[$+2])==null?void 0:Ee.t))break;z=$+1,E=Math.max(E,z+1)}}),y.filter(i=>i.kind==="enum"&&i.block).forEach(i=>{let o=!0;for(let m=i.block.open+1;m<i.block.close&&t[m].t!==";";m++)b[m]!==i.block||S[m]>=0||(o&&q(t[m])?(i.members.push({kind:"field",name:t[m].t,type:G(i.name),isStatic:!0,access:"public",note:"",at:m}),o=!1):t[m].t===","&&(o=!0));const u=(m,v,x,B,I)=>i.members.push({kind:"method",name:m,type:v,params:x,isStatic:B,access:"public",note:I});u("values",G(i.name,[],1),[],!0,"all the constants, as an array"),u("valueOf",G(i.name),[{type:G("String"),name:""}],!0,"the constant with this name"),u("name",G("String"),[],!1,"the constant's name"),u("ordinal",G("int"),[],!1,"its position in the list (the first is 0)")});const w=new Map;return t.forEach((i,o)=>{var v;if(i.t!=="extends"||!q(t[o-1])||!["<",","].includes((v=t[o-2])==null?void 0:v.t))return;const u=ie(t,o+1),m=t[o-1].t;u&&w.set(m,w.has(m)&&de(w.get(m))!==de(u[0])?je:u[0])}),{code:e,toks:t,quiet:n,mate:r,blockAt:b,root:p,classes:y,vars:R,bounds:w,classOfBlock:F}}function _t(e,t){const{toks:n,mate:s,classes:a,vars:l}=e,r=g=>a.find(j=>j.name===g&&g),d=g=>r(g)||Ne().get(g)||null,f=e.classOfBlock(e.blockAt[Math.min(t,n.length-1)]||e.root),p=(g,j=[])=>{const S=[],E=new Set,w=(o,u)=>{!o||E.has(o)||(E.add(o),S.push({c:o,map:u}),o.supers.forEach(m=>{const v=fe(m,u),x=d(m.name);x&&w(x,Ue(x.generics,v.args))}))};w(g,Ue(g.generics,j));const i=Ne().get("Object");return E.has(i)||S.push({c:i,map:{}}),S},b=(g,j,S,E,w)=>{for(const{c:i,map:o}of p(g,j)){const u=i.members.filter(x=>x.name===S&&x.kind===E);if(!u.length)continue;const m=E==="method"?u.filter(x=>x.params.length===w):u,v=[...new Set((m.length?m:u).map(x=>x.type?de(fe(x.type,o)):""))];return v.length!==1||!v[0]?null:fe((m.length?m:u)[0].type,o)}return null};let k=0;const C=(g,j)=>{let S=null;for(const E of l)E.name===g&&E.from<j&&j<=E.to&&(!S||E.from>S.from)&&(S=E);if(S){if(S.type)return{type:S.type};if(S.init)return y(...S.init);if(S.each){const E=y(...S.each);return E!=null&&E.type?A(E.type):null}return null}for(let E=e.classOfBlock(e.blockAt[Math.min(j,n.length-1)]);E;E=E.outer)if(p(E).some(({c:w})=>w.members.some(i=>i.kind==="field"&&i.name===g))){const w=b(E,E.generics.map(i=>G(i)),g,"field");return w?{type:w}:null}return r(g)||Ne().has(g)&&g!=="State"?{cls:!0,name:g}:null},A=g=>{if(g.dims)return{type:{...g,dims:g.dims-1}};const j=d(g.name),S=j&&p(j,g.args).find(E=>E.c.name==="Iterable");return S?{type:S.map.E||S.map.T||je}:null},y=(g,j)=>{if(k++>20||j<=g)return null;const S=F(j);return S&&S.start===g?S:null},F=g=>{var E,w,i,o,u,m,v,x,B,I,J,_,V,pe,ae;const j=n[g-1];if(!j||k++>200)return null;if(j.k==="str")return{type:G("String"),start:g-1};if(j.t==="]"&&j.k==="sym"){const O=s[g-1];if(O<1)return null;const T=F(O);return!((E=T==null?void 0:T.type)!=null&&E.dims)||T.made?null:{type:{...T.type,dims:T.type.dims-1},start:T.start}}if(j.t===")"&&j.k==="sym"){const O=s[g-1];if(O<0)return null;let T=O-1;if(((w=n[T])==null?void 0:w.t)===">"){let P=0;do n[T].t===">"&&P++,n[T].t==="<"&&P--,T--;while(T>0&&P>0)}if(q(n[T])||["this","super"].includes((i=n[T])==null?void 0:i.t)){if(!q(n[T]))return null;let P=T;for(;((o=n[P-1])==null?void 0:o.t)==="."&&q(n[P-2]);)P-=2;if(((u=n[P-1])==null?void 0:u.t)==="new"){const N=ie(n,P);return!N||N[1]!==O||!d(N[0].name)?null:{type:N[0],start:P-1}}if(T!==O-1)return null;const Z=O+1===g-1?0:1+R(O,g-1);if(((m=n[T-1])==null?void 0:m.t)==="."){const N=F(T-1);if(!N)return null;const ee=W(N,n[T].t,Z);return ee&&{type:ee,start:N.start}}for(let N=e.classOfBlock(e.blockAt[T]);N;N=N.outer)if(p(N).some(({c:ee})=>ee.members.some(Q=>Q.kind==="method"&&Q.name===n[T].t))){const ee=b(N,N.generics.map(Q=>G(Q)),n[T].t,"method",Z);return ee&&{type:ee,start:T}}return null}if(((v=n[T])==null?void 0:v.k)==="id"&&!["return","else","do","case","throw","assert"].includes(n[T].t))return null;if(((x=n[O+1])==null?void 0:x.t)==="("&&s[O+1]>0){const P=ie(n,O+2);if(P&&P[1]===s[O+1]&&P[1]+1<g-1){let Z=!0;for(let N=P[1]+1;N<g-1;N++)s[N]>N?N=s[N]:n[N].k==="sym"&&n[N].t!=="."&&(Z=!1);return Z&&d(P[0].name)?{type:P[0],start:O}:null}}const z=y(O+1,g-1);return z!=null&&z.type?{type:z.type,start:O}:null}if(j.k!=="id")return null;if(j.t==="this"){if(((B=n[g-2])==null?void 0:B.t)==="."){const T=r((I=n[g-3])==null?void 0:I.t);return T?{type:G(T.name,T.generics.map(z=>G(z))),self:T,start:g-3}:null}const O=e.classOfBlock(e.blockAt[g-1]);return O?{type:G(O.name,O.generics.map(T=>G(T))),self:O,start:g-1}:null}if(j.t==="super"){const O=e.classOfBlock(e.blockAt[g-1]);if(!O)return null;const T=O.supers.find(z=>d(z.name)&&O.kind!=="interface");return!T&&O.supers.length?null:{type:T||je,viaSuper:!0,start:g-1}}if(j.t==="class"&&((J=n[g-2])==null?void 0:J.t)==="."){const O=F(g-2);return O!=null&&O.cls?{type:G("Class"),start:O.start}:null}if(!q(j)||Xe.has(j.t))return null;if(((_=n[g-2])==null?void 0:_.t)==="."){const O=F(g-2);if(!O)return null;if(O.cls&&(a.find(Z=>{var N;return Z.name===j.t&&((N=Z.outer)==null?void 0:N.name)===O.name})||O.name==="Thread"&&j.t==="State"))return{cls:!0,name:j.t,start:O.start};if((V=O.type)!=null&&V.dims)return null;const T=O.self||d(O.cls?O.name:O.type.name),z=T&&b(T,((pe=O.type)==null?void 0:pe.args)||[],j.t,"field");return z?{type:z,start:O.start}:null}const S=C(j.t,g-1);return S&&{...S,start:g-1,isNew:((ae=n[g-2])==null?void 0:ae.t)==="new"}},R=(g,j)=>{let S=0;for(let E=g+1;E<j;E++)s[E]>E?E=s[E]:n[E].t===","&&e.blockAt[E]===e.blockAt[g]&&S++;return S},W=(g,j,S)=>{var w,i;if((w=g.type)!=null&&w.dims)return j==="clone"?g.type:null;const E=g.self||d(g.cls?g.name:g.type.name);return E?b(E,((i=g.type)==null?void 0:i.args)||[],j,"method",S):null};return{before:F,find:d,own:r,family:p,here:f}}const $e=(e,t)=>e.quiet.some(n=>t>n.s&&t<n.e),De=e=>{for(;e!=null&&e.outer;)e=e.outer;return e};function Ht(e,t){var E,w;const n=e.slice(Math.max(0,t-200),t).match(/\.([A-Za-z_$][\w$]*)?$/);if(!n)return null;const s=n[1]||"",a=t-s.length-1,l=Pt(e);if($e(l,a)||$e(l,a+1)||$e(l,t))return null;const r=l.toks.findIndex(i=>i.s===a&&i.t===".");if(r<1||l.toks[r-1].t===".")return null;const d=e.slice(e.lastIndexOf(`
`,a)+1,a);if(/^\s*(import|package)\b/.test(d))return null;const f=_t(l,r),p=f.before(r);if(!p)return null;p.type&&!p.type.dims&&!p.self&&!f.find(p.type.name)&&l.bounds.has(p.type.name)&&(p.type=l.bounds.get(p.type.name));const b=(i,o,u)=>{const m=s.toLowerCase(),v=u.filter(x=>x.name.toLowerCase().startsWith(m));return v.length?{title:i,isStatic:o,dot:a,prefix:s,items:v}:null};if((E=p.type)!=null&&E.dims)return b(de(p.type),!1,[{kind:"field",name:"length",sig:"length",ret:"int",note:"how many boxes the array has (no brackets after it)"},{kind:"method",name:"clone",sig:"clone()",ret:de(p.type),note:"a copy of the array"}]);const k=!!p.cls,C=p.self||f.find(k?p.name:p.type.name);if(!C)return null;const A=De(f.here),y=p.self||p.viaSuper,F=[],R=new Set,W=f.family(C,((w=p.type)==null?void 0:w.args)||[]),g=k?l.classes.filter(i=>i.name&&i.outer===C&&!(i.access==="private"&&De(i)!==A)):[],j=i=>({kind:"class",name:i.name,sig:i.name,ret:i.kind,note:""});if(p.isNew)return b(C.name,!0,g.map(j));for(const{c:i,map:o}of W){if(k&&i!==C&&i.kind==="interface")continue;const u=i.lib?i.members:[...i.members.filter(m=>m.kind==="field"),...i.members.filter(m=>m.kind==="method")];for(const m of u){if(!!m.isStatic!==k||m.access==="private"&&(i!==C||De(i)!==A||!A)||i.lib&&m.access==="protected"&&!y)continue;const v=(m.params||[]).map(I=>de(fe(I.type,o))),x=m.kind==="field"?m.name:`${m.name}(${v.join()})`;if(R.has(x))continue;R.add(x);const B=m.kind==="field"?m.name:`${m.name}(${v.map((I,J)=>m.params[J].name?`${I} ${m.params[J].name}`:I).join(", ")})`;F.push({kind:m.kind,name:m.name,sig:B,ret:m.type?de(fe(m.type,o)):"?",note:m.note})}}F.push(...g.map(j)),k&&/\bClass\s*<|\bjava\.lang\.(?:reflect|annotation)\b/.test(e)&&F.push({kind:"field",name:"class",sig:"class",ret:"Class",note:"the Class object that describes this class (reflection)"});const S=k?C.name:p.self?p.self.name||de(p.self.supers[0]):de(p.type);return b(S,k,F)}const ht=(e,t)=>{try{return Ht(e,t)}catch(n){return console.warn("member list:",n),null}};function Ut(e,t){const[n,s]=L.useState(null),a=L.useRef(null),l=(f,p)=>s(b=>p?{code:f,found:p}:b&&null),r=(f,p)=>{if(!e)return;const b=ht(f,p);b||(a.current=null),l(f,b&&a.current===f.slice(0,b.dot)?null:b)},d=e&&n&&n.code===t?n.found:null;return{open:d,typed:r,moved:(f,p)=>{if(!d||f===p&&f===d.dot+1+d.prefix.length)return;const b=f===p?ht(t,f):null;l(t,b&&b.dot===d.dot?b:null)},hide:()=>{d&&(a.current=t.slice(0,d.dot),s(null))},close:()=>s(f=>f&&null)}}const Kt=L.lazy(()=>Lt(()=>import("./MemberList-Ty-g5FRR.js"),__vite__mapDeps([0,1,2,3])).catch(()=>({default:()=>null}))),Vt=new Set("abstract assert boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long new package private protected public return short static super switch this throw throws try var void while true false null".split(" ")),Gt=new Set("System String Scanner Math Integer Double Character Boolean Object out in println print printf nextInt nextLine nextDouble next length charAt equals main args".split(" "));function Yt(e){const t=/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\b\d+(?:\.\d+)?[LlFfDd]?\b)|([A-Za-z_]\w*)|(\s+|.)/g,n=[];let s,a=0;for(;s=t.exec(e);){const[l,r,d,f,p]=s;let b=h.text,k={};r&&r.startsWith("// ✎")?(b=h.bronze,k.background=ue(h.amber,"2E")):r?(b=h.com,k.fontStyle="italic"):d?b=h.str:f?b=h.num:p&&Vt.has(p)?(b=h.kw,k.fontWeight=600):p&&Gt.has(p)&&(b=h.fn),n.push(c.jsx("span",{style:{color:b,...k},children:l},a++))}return n}const ut=22;function qt({value:e,onChange:t,onRun:n,allowPaste:s=!1,minLines:a=6,readOnly:l=!1,label:r="Main.java",members:d=!1}){const f=L.useRef(null),p=L.useRef(null),b=L.useRef(null),[k,C]=L.useState(""),A=Math.max(a,e.split(`
`).length),y=Ut(d&&!l,e),F=(w,i,o=i)=>{t(w),y.typed(w,o),requestAnimationFrame(()=>{f.current&&(f.current.selectionStart=i,f.current.selectionEnd=o)})},R=w=>{const i=w.target.value,o=w.target.selectionStart,u=i.split(`
`),m=e.split(`
`),v=i.slice(0,o).split(`
`).length-1,x=m[v],B=u[v];if(u.length===m.length&&x!==B&&x!==void 0&&Ae.test(x)){let I=0;for(;I<x.length&&I<B.length&&x[I]===B[I];)I++;let J=0;for(;J<x.length-I&&J<B.length-I&&x[x.length-1-J]===B[B.length-1-J];)J++;const _=x.match(Ae)[1]+B.slice(I,B.length-J);u[v]=_,F(u.join(`
`),u.slice(0,v).join(`
`).length+(v?1:0)+_.length);return}t(i),y.typed(i,o)},W=w=>{const i=w.target,o=i.selectionStart,u=i.selectionEnd;if(w.key==="Escape"&&y.hide(),(w.ctrlKey||w.metaKey)&&w.key==="Enter"){w.preventDefault(),y.close(),n==null||n();return}if(o===u&&!w.ctrlKey&&!w.metaKey&&!w.altKey&&(w.key.length===1||w.key==="Backspace"||w.key==="Delete")){const m=e.lastIndexOf(`
`,o-1)+1,v=e.indexOf(`
`,o),x=v<0?e.length:v,B=e.slice(m,x).match(Ae);if(B){w.preventDefault();const I=B[1]+(w.key.length===1?w.key:"");F(e.slice(0,m)+I+e.slice(x),m+I.length);return}}if(w.key==="Tab"){w.preventDefault();const m=e.lastIndexOf(`
`,o-1)+1;if(w.shiftKey){const v=e.slice(m).match(/^ {1,4}/);v&&F(e.slice(0,m)+e.slice(m+v[0].length),Math.max(m,o-v[0].length))}else if(o!==u){const v=e.slice(m,u).replace(/^/gm,"    ");F(e.slice(0,m)+v+e.slice(u),o+4,m+v.length)}else F(e.slice(0,o)+"    "+e.slice(u),o+4);return}if(w.key==="Enter"){w.preventDefault();const m=e.lastIndexOf(`
`,o-1)+1,v=e.slice(m,o);let x=v.match(/^ */)[0];/\{\s*(\/\/.*)?$/.test(v)&&(x+="    ");const B=`
`+x;F(e.slice(0,o)+B+e.slice(u),o+B.length);return}if(w.key==="}"&&o===u){const m=e.lastIndexOf(`
`,o-1)+1,v=e.slice(m,o);if(/^ {4,}$/.test(v)){w.preventDefault(),F(e.slice(0,o-4)+"}"+e.slice(u),o-3);return}}if(w.key==="Backspace"&&o===u&&o>0){const m=e.lastIndexOf(`
`,o-1)+1,v=e.slice(m,o);v.length&&/^ +$/.test(v)&&v.length%4===0&&(w.preventDefault(),F(e.slice(0,o-4)+e.slice(o),o-4))}},g=w=>{s||(w.preventDefault(),C("Type it in yourself — that's how your fingers learn Java. ✍️"),setTimeout(()=>C(""),2600))},j=()=>{if(p.current&&f.current){const{scrollTop:w,scrollLeft:i}=f.current;p.current.style.transform=`translate(${-i}px, ${-w}px)`,b.current.style.transform=`translateY(${-w}px)`}};L.useLayoutEffect(j);const S={margin:0,padding:"10px 12px",fontFamily:X,fontSize:14.5,lineHeight:`${ut}px`,whiteSpace:"pre",overflow:"auto",tabSize:4,border:"none",letterSpacing:0,fontVariantLigatures:"none",fontFeatureSettings:'"liga" 0, "calt" 0'},E=`min(${Math.min(A,22)*ut+36}px, max(170px, calc(var(--fh-vh, 1vh) * 100 - 190px)))`;return c.jsxs("div",{style:{border:`1.5px solid ${h.borderStrong}`,borderRadius:10,overflow:"hidden",background:h.codeBg,position:"relative"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"6px 12px",background:h.deep,borderBottom:`1px solid ${h.border}`,fontSize:12,color:h.slate},children:[c.jsx("span",{style:{width:9,height:9,borderRadius:5,background:h.amber}}),c.jsx("span",{style:{fontFamily:X},children:r}),c.jsx("span",{style:{marginLeft:"auto",color:h.muted,fontSize:11},children:l?"read only":"Tab = indent · Ctrl+Enter = run"})]}),c.jsxs("div",{style:{display:"flex",height:E},children:[c.jsx("div",{style:{overflow:"hidden",minWidth:40,background:h.gutter,borderRight:`1px solid ${h.border}`,userSelect:"none"},children:c.jsx("div",{ref:b,"data-fh-gutter":!0,style:{...S,overflow:"visible",padding:"10px 8px",textAlign:"right",color:h.muted,willChange:"transform"},children:Array.from({length:Math.max(A,e.split(`
`).length)},(w,i)=>c.jsx("div",{children:i+1},i))})}),c.jsxs("div",{style:{position:"relative",flex:1,minWidth:0},children:[c.jsx("div",{"aria-hidden":!0,style:{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none"},children:c.jsxs("pre",{ref:p,"data-fh-code-layer":!0,style:{...S,overflow:"visible",minWidth:"100%",minHeight:"100%",boxSizing:"border-box",width:"max-content",color:h.text,willChange:"transform"},children:[Yt(e),`
`]})}),c.jsx("textarea",{ref:f,value:e,readOnly:l,onChange:R,onKeyDown:l?void 0:W,onSelect:w=>y.moved(w.target.selectionStart,w.target.selectionEnd),onBlur:y.close,onScroll:j,onPaste:g,onDrop:g,spellCheck:!1,autoCorrect:"off",autoCapitalize:"off",autoComplete:"off","data-gramm":"false","aria-label":"Java code editor",style:{...S,position:"absolute",inset:0,width:"100%",height:"100%",resize:"none",outline:"none",background:"transparent",color:"transparent",caretColor:h.text}})]})]}),y.open&&c.jsx(L.Suspense,{fallback:null,children:c.jsx(Kt,{list:y.open,pre:p,ta:f})}),k&&c.jsx("div",{style:{position:"absolute",left:"50%",bottom:12,transform:"translateX(-50%)",background:h.navy,color:"#fff",padding:"8px 14px",borderRadius:8,fontSize:13,boxShadow:"0 4px 14px rgba(0,0,0,.18)",whiteSpace:"nowrap"},children:k})]})}const Xt=7;function Zt({unitId:e,exam:t=!1,teacher:n=!1}={}){if(n)return!0;if(t)return!1;const s=String(e||"");if(/^LabExp/.test(s)||/^UnitTK_/.test(s))return!0;const a=s.match(/^Unit(\d+)_/);return!!a&&Number(a[1])>=Xt}const Qt=`class FhThreads {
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
}`,jt=String.raw`([A-Za-z_]\w*(?:\[[^\]\n]*\])?(?:\.[A-Za-z_]\w*(?:\[[^\]\n]*\])?)*)`,en=new RegExp(String.raw`(^|[;{}\s])${jt}\.join\(\s*\)\s*;`,"gm"),tn=new RegExp(String.raw`(^|[^\w.])${jt}\.isAlive\(\s*\)`,"gm"),nn=e=>/\b(Thread|Runnable)\b/.test(e);function Et(e){const t=/\bstatic\s+void\s+main\s*\([^)]*\)[^{;]*\{/.exec(e);if(!t)return null;const n=t.index+t[0].length-1;let s=0;for(let a=n;a<e.length;a++){const l=e[a],r=e[a+1];if(l==="/"&&r==="/"){if(a=e.indexOf(`
`,a),a<0)return null;continue}if(l==="/"&&r==="*"){if(a=e.indexOf("*/",a+2),a<0)return null;a++;continue}if(l==='"'||l==="'"){for(a++;a<e.length&&e[a]!==l;a++)if(e[a]==="\\"&&a++,e[a]===`
`)return null;continue}if(l==="{")s++;else if(l==="}"&&--s===0)return{open:n,close:a}}return null}function an(e,{wrapMain:t=!0}={}){if(!nn(e)||/\bclass\s+FhThreads\b/.test(e))return{src:e,extraFrom:null};let n=e.replace(en,(l,r,d)=>`${r}FhThreads.join(${d});`).replace(tn,(l,r,d)=>`${r}FhThreads.alive(${d})`);const s=t?Et(n):null;s&&(n=n.slice(0,s.open+1)+" FhThreads.begin(); try {"+n.slice(s.open+1,s.close)+"} finally { FhThreads.end(); }"+n.slice(s.close));const a=e.split(`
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
}`,kt=e=>/\b(JFrame|JPanel|JLabel|JButton|javax\.swing)\b/.test(e);function hn(e){if(!kt(e)||/\bclass\s+FhWindow\b/.test(e))return{src:e,extraFrom:null};let t=e.replace(/\bEXIT_ON_CLOSE\b/g,"DISPOSE_ON_CLOSE").replace(/\bSystem\s*\.\s*exit\s*\(/g,"FhWindow.exit(");const n=Et(t);n&&(t=t.slice(0,n.open+1)+" FhWindow.begin(); try {"+t.slice(n.open+1,n.close)+"} finally { FhWindow.end(); }"+t.slice(n.close));const s=e.split(`
`).length;return{src:t+`
`+dn,extraFrom:s+1}}const un="https://cjrtnc.leaningtech.com/4.2/loader.js",pt=`/app${new URL("/course_java/engine/",location.href).pathname}`;let Se=null,Ke=null,Ct="idle",We=null,Be=Promise.resolve(),Fe={file:null,code:null,answer:null};const Ve=new Set,Je=e=>{Ct=e,Ve.forEach(t=>t(e))};function pn(e){return Ve.add(e),e(Ct),()=>Ve.delete(e)}function mn(e){return window.cheerpjInit?Promise.resolve():new Promise((t,n)=>{const s=document.createElement("script");s.src=e,s.onload=t,s.onerror=n,document.head.appendChild(s)})}function Ze(){return We||(We=(async()=>{try{Je("loading"),await mn(un),await window.cheerpjInit({version:17,status:"none"});const e=await window.cheerpjRunLibrary(`${pt}fhrunner.jar:${pt}ecj.jar`);Ke=e,Se=await e.FhRunner,await Se.compile("Main.java","public class Main { public static void main(String[] a) { for (int i = 0; i < 2; i++) System.out.println(i); } }"),await Se.run("Main","",2e3),Je("ready")}catch(e){console.error(e),Je("failed")}})()),We}function Qe(e){const t=e.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,""),n=t.match(/public\s+(?:final\s+)?class\s+([A-Za-z_]\w*)/)||t.match(/\bclass\s+([A-Za-z_]\w*)/);return n?n[1]:null}const gn=e=>e.replace(/[\u0001\u0002]/g,"");async function fn(e,t,n,s,a){var m,v;if(await Ze(),!Se)return{stdout:"",error:{type:"RunnerError",msg:"Java could not start in this browser."},compileErrors:[]};const l=Qe(e),r=a||l;if(!l)return{stdout:"",className:l,error:{type:"NoClass",msg:"No class found"},compileErrors:[]};s==null||s("compiling");const d=l+".java",f=cn(e),p=hn(f.src),b=an(p.src,{wrapMain:!kt(e)}),k=b.src,C=f.extraFrom||p.extraFrom||b.extraFrom,y=Fe.file===d&&Fe.code===k?Fe.answer:await Se.compile(d,k);if(Fe={file:d,code:k,answer:y},y.startsWith("ERR")){let x=y.split(`
`).slice(1).filter(Boolean).map(B=>{const[I,J,..._]=B.split("|");return{line:+I||null,pos:+J,msg:_.join("|")}});return C&&x.some(B=>!B.line||B.line<C)&&(x=x.filter(B=>!B.line||B.line<C)),{stdout:"",className:l,error:{type:"CompileError",line:(m=x[0])==null?void 0:m.line,msg:(v=x[0])==null?void 0:v.msg},compileErrors:x}}s==null||s("running");const F=t.length?t.join(`
`)+`
`:"",R=await Se.run(r,F,n),W=R.indexOf(`
`),g=R.slice(0,W),j=R.slice(W+1),[S,...E]=g.split(" "),w={NEEDS_INPUT:"NeedsInput",TIMEOUT:"Timeout",TOO_MUCH_OUTPUT:"TooMuchOutput"};let i=null;S==="EXCEPTION"?i={type:E[0].split(".").pop(),line:+E[1]>0?+E[1]:null,msg:"",full:E[0]}:S==="RUNNER"?i={type:E[0]==="no"?"NoMain":"RunnerError",msg:E.join(" ")}:w[S]&&(i={type:w[S],msg:""});const o=S==="EXCEPTION"?j.replace(/Exception in thread "main"[\s\S]*$/,""):j,u=S==="EXCEPTION"?(j.match(/Exception in thread "main"[\s\S]*$/)||[""])[0]:"";return{stdout:gn(o),trace:u,className:l,error:i,compileErrors:[]}}function Te(e,{inputs:t=[],timeoutMs:n=4e3,onPhase:s,mainClass:a}={}){const l=Be.then(()=>fn(e,t,n,s,a));return Be=l.catch(()=>{}),l}function bn(){const e=Be.then(async()=>Ke&&await(await Ke.java.lang.System).getProperty("fh.live")||"");return Be=e.catch(()=>{}),e.catch(()=>"")}const Ge=(e,t)=>t?(e.split(`
`)[t-1]||"").trim():"",mt={printf:["System.out.printf",'Java has printf too, but it belongs to System.out: System.out.printf("%d\\n", n);  For a simple line, System.out.println(...) is easier.',"C"],puts:["System.out.println","Java's version of puts is System.out.println(...).","C"],scanf:["a Scanner","Java reads typed input with a Scanner: sc.nextInt() for a whole number, sc.nextLine() for a line of text. No & and no %d.","C"],strlen:[".length()","In Java a String knows its own length: name.length().","C"],NULL:["null",`Java's "nothing" value is null, in lowercase.`,"C"],malloc:["new","Java makes objects with new and frees them for you (the garbage collector). No malloc, no free.","C"],free:["nothing","Java frees memory for you — the garbage collector does it. Just delete this line.","C"]},gt={True:["true","Java's booleans are lowercase: true and false."],False:["false","Java's booleans are lowercase: true and false."],None:["null",`Java's "nothing" value is null.`],print:["System.out.println","In Java, printing is System.out.println(...) — or System.out.print(...) to stay on the same line."],input:["a Scanner","Java reads typed input with a Scanner: sc.nextLine() for text, sc.nextInt() for a whole number."],len:[".length()","In Java a String knows its own length: name.length()."],str:["String","Java's text type is String (capital S)."],elif:["else if","Java writes else if as two words."]},ze={string:"String",scanner:"Scanner",system:"System",integer:"Integer",math:"Math"},Pe={bool:"boolean",unsigned:"int",FILE:"a Scanner / File",struct:"a class"},ft=e=>mt[e]?[...mt[e]]:gt[e]?[...gt[e],"Python"]:null;function wn(e,t=""){const n=e.msg||"",s=e.line,a=Ge(t,s),l=(d,f,p)=>({title:d,body:f,tip:p,line:s,src:a,raw:n});let r;if(/^Syntax error, insert ";"/.test(n))return l("Missing semicolon ;","Every Java statement ends with a semicolon — it is Java's full stop. Java noticed it was missing at the end of this line.","Put ; at the end of the statement.");if(r=n.match(/^Syntax error, insert "}" to complete/))return l("A { has no matching }","Every { needs a } that closes it. One block (a class, a method, an if or a loop) was opened but never closed.","Count your braces. Indenting each block makes the missing } easy to spot.");if(/^Syntax error, insert "\)"/.test(n))return l("A ( has no matching )","Brackets come in pairs. Java reached the end of the statement before the ) that closes it.","Check the brackets on this line pair up.");if(/String literal is not properly closed/.test(n))return l('A string is missing its closing "','Text in Java goes between two double quotes. This one starts with " but never ends.','Add the closing " before the bracket.');if(/Invalid character constant/.test(n))return l('Text needs "double quotes"',"Same as in C: single quotes hold exactly ONE character (a char, like 'A'); text (a String) needs double quotes.",`Write "hello", not 'hello'.`);if(r=n.match(/^(\w+) cannot be resolved to a variable/)){const d=r[1],f=ft(d);if(f)return l(`"${d}" is ${f[2]}, not Java`,f[1],`Use ${f[0]}.`);const b=[...t.matchAll(/\b(?:int|double|String|boolean|char|long|float|var|Scanner)\s+([A-Za-z_]\w*)/g)].map(k=>k[1]).find(k=>k.toLowerCase()===d.toLowerCase());return b?l(`"${d}" is not "${b}"`,`Java is case-sensitive: ${d} and ${b} are different names.`,`Write ${b}.`):l(`Java doesn't know "${d}"`,`A variable must be declared — given a type — before it is used, e.g.  int ${d} = 0;  Is it spelt the same everywhere? Was it declared inside a different { } block?`,`Declare ${d} (with its type) before this line, or fix the spelling.`)}if(r=n.match(/^([\w.]+) cannot be resolved to a type/)){const d=r[1];if(d==="Scanner")return l("Java can't find Scanner","Scanner lives in the package java.util. Java only knows classes from java.lang (String, System, Math…) without being told where to look.","Add  import java.util.Scanner;  as the very first line.");if(Pe[d])return l(`"${d}" is C, not Java`,d==="bool"?"Java's true/false type is spelt boolean.":`Java has no ${d}. Use ${Pe[d]}.`,`Use ${Pe[d]}.`);const f=d.split(".")[0];return ze[f]?l(`"${f}" needs a capital letter`,`Class names in Java start with a capital: ${ze[f]}. Java is case-sensitive.`,`Write ${ze[f]}.`):l(`Java doesn't know the type "${d}"`,"Is it spelt right, with the right capitals? If it comes from a library, it needs an import line at the top.","Check the spelling, or add the import.")}if(r=n.match(/^The method (\w+)\((.*)\) is undefined for the type (\w+)/)){const[,d,,f]=r;if(f==="PrintStream")return l(`System.out has no method "${d}"`,"System.out knows print, println and printf.",'Check the spelling: println is p-r-i-n-t-l-n ("print line").');const p=ft(d);return p?l(`"${d}( )" is ${p[2]}, not Java`,p[1],`Use ${p[0]}.`):l(`There is no method "${d}" here`,`Java looked for a method called ${d} in ${f} and found none. Check the spelling and the capitals.`,"Fix the method name.")}if(r=n.match(/^Type mismatch: cannot convert from (\S+) to (\S+)/)){const[,d,f]=r;return d==="int"&&f==="boolean"?l("= is not ==","A single = stores a value. To compare, Java needs ==. An if needs a true/false question.","Use == to compare."):d==="String"&&f==="int"?l("Text is not a number",'Java will not quietly turn text into a number. "5" (in quotes) is text; 5 is a number.',"Remove the quotes, or convert with Integer.parseInt(text) — or read it with sc.nextInt()."):d==="double"&&f==="int"?l("A decimal won't fit in an int","An int holds whole numbers only. Java refuses to throw away the decimal part silently.","Make the variable a double, or convert on purpose: (int) value."):l(`A ${d} can't go into a ${f}`,`Every variable in Java has a fixed type. This value is a ${d}, but the place it's going expects a ${f}.`,"Change the variable's type, or convert the value.")}if(/\bclass\s+\w+\s+(extend|extent|extents|inherits)\s+\w+/.test(a||""))return l("extends needs its s","Java's inheritance keyword is spelled exactly extends.","Write  class Child extends Parent {");if(r=n.match(/^The local variable (\w+) may not have been initialized/)){const d=t.match(new RegExp(`\\b([A-Z]\\w*)\\s+${r[1]}\\s*;`));return d&&d[1]!=="String"?l(`${r[1]} points to no object`,`${d[1]} ${r[1]}; only makes a label. No ${d[1]} object exists until new builds one.`,`Write  ${d[1]} ${r[1]} = new ${d[1]}();`):l(`${r[1]} has no value yet`,`Java insists that a variable gets a value before it is read. On some path through your code, ${r[1]} is used before anything is stored in it.`,`Give it a starting value, e.g.  int ${r[1]} = 0;`)}return(r=n.match(/^(\w+) cannot be resolved or is not a field/))&&r[1]==="length"?l("length( ) needs brackets for a String","For a String, length is a method: name.length(). (Arrays are different: arr.length, no brackets.)","Write .length()"):(r=n.match(/^The public type (\w+) must be defined in its own file/))?l("Class name and file name must match",`In Java a public class called ${r[1]} must live in ${r[1]}.java.`,"Keep one public class per program."):/^This method must return a result of type/.test(n)?l("Some path doesn't return","The method promises to return a value, but on at least one path (e.g. when the if is false) it reaches the end without a return.","Add a return for every path — often at the end of the method."):/^Unhandled exception type/.test(n)?l("A checked exception is not dealt with",`This line can throw ${n.replace(/^Unhandled exception type\s*/,"")}, and Java wants your program to say what happens then.`,"Put the line in try { ... } catch (...) { ... }, or add throws to the method's header (Lesson 10.5)."):/^Unreachable code/.test(n)?l("This line can never run","It comes after a return, break or endless loop, so Java can never reach it — and Java treats that as a mistake.","Move or remove the line."):/Syntax error on token "#"/.test(n)||/^\s*#\s*include/.test(a)?l("#include is C, not Java","Java has no preprocessor. Classes from java.lang (System, String, Math) need nothing; others are brought in with import, e.g.  import java.util.Scanner;","Delete the #include line."):l("Java can't compile this yet",n,"Read the line Java points to, and the one just above it.")}const yn={InputMismatchException:["The input wasn't the kind Scanner expected",`sc.nextInt() wants a whole number, but what was typed (e.g. "seventy", or 7.5) isn't one. The program stops.`,"Type a whole number — or read the line as text and check it."],ArrayIndexOutOfBoundsException:["Index outside the array","An array of length n has indexes 0 to n-1. The program asked for one that doesn't exist — often n itself.","Check the loop condition: i < arr.length, not i <= arr.length."],StringIndexOutOfBoundsException:["Position outside the String","A String of length n has positions 0 to n-1.","Check the index you pass to charAt / substring."],ArithmeticException:["Division by zero","Whole-number division by 0 has no answer, so Java stops the program.","Check the divisor isn't 0 before dividing."],NullPointerException:["Using something that is null","A variable that should hold an object holds null (nothing), and the program tried to use it.","Find which variable is null and give it a real object first."],FileNotFoundException:["The file isn't there","The program tried to open a file that doesn't exist (or a folder in its path doesn't).","Check the file's name letter by letter, and that the file is written before it is read."],NotSerializableException:["This object can't be saved","writeObject met an object whose class does not say implements Serializable. Every object inside the one you save needs it too.","Add implements Serializable to the class named in the message."],EOFException:["The file ended too early","The program tried to read one more object than the file holds.","Read exactly as many objects as you wrote, or save one ArrayList that holds them all."],InvalidClassException:["The class has changed","The file was written by a different version of this class.","Use the same serialVersionUID, or write the file again."],CloneNotSupportedException:["This class can't be cloned","super.clone() works only for a class that says implements Cloneable.","Add implements Cloneable to the class."],ClassCastException:["That object is another type","A cast such as (String) says what the object really is. This object is something else.","Check what was put in. With generics, such as ArrayList<String>, the compiler checks it for you."],ClassNotFoundException:["No class with that name","Class.forName(...) or readObject() needs a class that isn't in this program.","Check the class name, capital letters too."],NoSuchMethodException:["No method with that name","The class has no public method with this name and these parameter types.",'Check the spelling, and give the parameter types too: getMethod("add", int.class).'],NoSuchFieldException:["No field with that name","The class does not declare a field with this name.","Check the spelling, and use getDeclaredField for a private field."],IllegalAccessException:["That member is private","Reflection found the member, but private still counts.","Call setAccessible(true) on the field or method first."],InvocationTargetException:["The method you called has failed","invoke() found and ran the method, and the method itself threw an exception.","Look inside that method: getCause() gives its exception."],NumberFormatException:["That text isn't a number","Integer.parseInt(...) was given text it can't read as a whole number.","Check what is being converted."],StackOverflowError:["The method keeps calling itself","Each call waits for the next one, forever, until Java runs out of room.","Make sure the recursion has a base case that stops it."],Timeout:["Your program ran too long","It was stopped after a few seconds — usually a loop whose condition never becomes false.","Check that something inside the loop changes the condition (i++, reading new input…)."],TooMuchOutput:["Your program printed too much","It was stopped after 20,000 characters — almost always a loop that never ends.","Check the loop's condition and its update."],NoMain:["Java can't find main","Java starts a program at  public static void main(String[] args)  inside the class.","Check that line is spelt exactly."],NoClass:["There's no class yet","Every Java program lives inside a class:  public class Main { ... }","Wrap your code in a class with a main method."]};function xn(e,t=""){const n=yn[e.type];return n?{title:n[0],body:n[1],tip:n[2],line:e.line,src:Ge(t,e.line)}:{title:`${e.type}`,body:"The program stopped with this exception.",tip:"Read what the program was doing just before it stopped.",line:e.line,src:Ge(t,e.line)}}function Ye(e,t=""){return e?e.type==="CompileError"?wn(e,t):xn(e,t):null}const ge=e=>e.replace(/\r/g,"").split(`
`).map(t=>t.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,"");function bt(e,t){const n=ge(e),s=ge(t);if(n===s)return null;if(n==="")return"Your program printed nothing. Did you use System.out.println( )?";if(n.toLowerCase()===s.toLowerCase())return"So close — the letters match but the capitals don't. Output must match exactly.";if(n.replace(/\s+/g,"")===s.replace(/\s+/g,""))return"The characters are right but the spacing differs — check spaces, and print vs println.";const a=n.split(`
`),l=s.split(`
`),r=l.findIndex((d,f)=>d!==a[f]);return r===-1?`Your output has ${a.length} lines; the expected output has ${l.length}. Each println makes one line.`:`Line ${r+1} differs. Expected "${l[r]}" but got "${a[r]??"(nothing)"}".`}const et=560,tt=380;let he=null,_e=null;const qe=new Set,Tt=()=>qe.forEach(e=>e());function vn(e){return qe.add(e),()=>qe.delete(e)}const Ot=e=>!!(he&&e&&he.parentNode===e);function It(){let e=document.getElementById("fh-lab-display-holder");return e||(e=document.createElement("div"),e.id="fh-lab-display-holder",e.style.cssText=`position:fixed;left:-10000px;top:0;width:${et}px;height:${tt}px;overflow:hidden;`,document.body.appendChild(e)),e}function nt(){return _e||(_e=(async()=>{await Ze(),he=document.createElement("div"),he.className="fh-lab-display",he.style.cssText=`width:${et}px;height:${tt}px;`,It().appendChild(he),window.cheerpjCreateDisplay(-1,-1,he)})()),_e}async function Sn(e){await nt(),e&&e.isConnected&&he.parentNode!==e&&(e.appendChild(he),Tt())}function jn(e){Ot(e)&&(It().appendChild(he),Tt())}const En=`class FhT {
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
${En}`:""}`,extraFrom:l,mainClass:`${n}$FhCheck`}}const Cn=(e,t)=>`static void look() throws Exception {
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
}`;async function Ft(e,{inputs:t=[],timeoutMs:n=6e3,checkClass:s,look:a,gui:l,onPhase:r}={}){var C,A,y;l&&await nt();const d=a?Cn(e,a):s;let f=e,p=null,b;if(d){const F=kn(e,d);F&&({src:f,extraFrom:p,mainClass:b}=F)}const k=await Te(f,{inputs:t,timeoutMs:n,onPhase:r,mainClass:b});if(((C=k.error)==null?void 0:C.type)==="CompileError"&&p){const F=k.compileErrors.filter(W=>!W.line||W.line<p),R=k.compileErrors.filter(W=>W.line&&W.line>=p);return!F.length&&R.length?{...k,error:{type:"HarnessError",msg:R[0].msg},compileErrors:[],harnessErrors:R}:{...k,compileErrors:F,error:{...k.error,line:(A=F[0])==null?void 0:A.line,msg:(y=F[0])==null?void 0:y.msg},harnessErrors:R}}return k}const Tn=e=>e.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"");function On(e,t){var d;const n=ge(t).split(`
`),s=ge(e.expect).split(`
`),a=s.findIndex((f,p)=>f!==n[p]),l=(d=e.inputs)!=null&&d.length?`when the user types ${e.inputs.map(f=>`"${f}"`).join(", ")}`:"with different values",r=a>=0?` Expected "${s[a]}" but got "${n[a]??"(nothing)"}".`:"";return`Works for the example, but not ${l}.${r} ${e.why||"Check edge cases — or is something hard-coded?"}`}const In=e=>{var t;return((t=e.error)==null?void 0:t.type)==="CompileError"?"":e.error?e.trace||`Exception in thread "main" java.lang.${e.error.type}`:""};async function Fn(e,t,n){e.gui&&await nt();const s=await Te(e.code,{inputs:e.inputs||[],timeoutMs:e.timeoutMs||4e3,onPhase:n}),a=In(s),l=ge(s.stdout+(a?`${s.stdout&&!s.stdout.endsWith(`
`)?`
`:""}${a.split(`
`)[0]}`:"")),r=ge(t||"");if(r===l)return{ok:!0,items:[{ok:!0,label:"Prediction"}],coach:null,first:s,errors:[]};const d=l.split(`
`),f=r?r.split(`
`):[],p=d.findIndex((A,y)=>A!==f[y]),b=A=>A===1?"Line 1 is":`Lines 1–${A} are`,k=A=>A.replace(/\s+/g," ").trim();let C;return r?p===-1?C=`Your first ${d.length} line${d.length>1?"s are":" is"} right, but Java stops there — you predicted ${f.length} lines.`:f[p]===void 0?C=`${b(p)} right, but Java prints more: ${d.length} lines in all.`:k(f[p])===k(d[p])?C=`Line ${p+1} has the right values but the wrong spacing.`:C=`Line ${p+1} isn't what Java prints.${p>0?` (${b(p)} right.)`:""} Java prints ${d.length} line${d.length>1?"s":""} in all.`:C="Type the output you predict — every line, exactly as Java would print it.",{ok:!1,items:[{ok:!1,label:"Prediction",msg:C}],coach:null,first:null,errors:[]}}function Bn(e,t){const n=Tn(t),s=[];return(e.requires||[]).forEach(a=>{a.re.test(n)||s.push(a.msg)}),(e.forbids||[]).forEach(a=>{a.re.test(n)&&s.push(a.msg)}),s}async function An(e,t,{onPhase:n}={}){var p,b,k,C;if(e.kind==="predict")return Fn(e,t,n);const s=(p=e.tests)!=null&&p.length?e.tests:[{inputs:[]}],a=[],l=[];let r=null,d=null,f=!1;for(let A=0;A<s.length;A++){const y=s[A];if(y.hidden&&f)continue;const F=y.setup||e.setup;F&&await Te(F.code,{inputs:F.inputs||[],timeoutMs:6e3});const R=await Ft(t,{inputs:y.inputs||[],timeoutMs:e.timeoutMs||(e.gui?2e4:4e3),onPhase:n,gui:e.gui,look:y.look,checkClass:y.checkClass});A===0&&(r=y.look&&!R.error?{...R,looked:!0}:R);const W=y.label||(y.hidden?`Hidden test ${A+1}`:s.length>1?`Test ${A+1}`:"Output");if(((b=R.error)==null?void 0:b.type)==="CompileError"){l.push("CompileError"),d=Ye(R.error,t);const j=R.compileErrors.length;a.push({ok:!1,label:"Compiles",msg:`Java found ${j} problem${j>1?"s":""} before running anything.`});break}if(((k=R.error)==null?void 0:k.type)==="HarnessError"){a.push({ok:!1,label:W,msg:`The checker could not use your program (${R.error.msg}). Keep the class, field and method names the task gives you.`}),f||(f=!y.hidden);continue}if(((C=R.error)==null?void 0:C.type)==="NeedsInput"){const j=(y.inputs||[]).length;a.push({ok:!1,label:W,msg:`Your program asked for more input than the test types in (${j} line${j===1?"":"s"}). Does it read the same things the task says?`}),f||(f=!y.hidden);continue}if(R.error){l.push(R.error.type),d=Ye(R.error,t),a.push({ok:!1,label:W,msg:`Stopped with ${R.error.type}.${y.hidden&&y.why?" "+y.why:""}`});break}let g=null;y.expect!==void 0&&ge(R.stdout)!==ge(y.expect)&&(g=y.look?`${y.why?y.why+" ":""}${bt(R.stdout,y.expect)}`:y.hidden?On(y,R.stdout):bt(R.stdout,y.expect)),!g&&y.check&&(g=y.check(R.stdout,R,t)),a.push({ok:!g,label:W,msg:g}),g&&!y.hidden&&(f=!0)}if(Bn(e,t).forEach(A=>a.push({ok:!1,label:"Rule",msg:A})),e.validate&&r&&!r.error){const A=e.validate(t,r);A&&a.push({ok:!1,label:"Rule",msg:A})}return{ok:a.length>0&&a.every(A=>A.ok),items:a,coach:d,first:r,errors:l}}const wt=500;function Ln(e){const t=L.useRef(null),[n,s]=L.useState(!1),[a,l]=L.useState(""),[r,d]=L.useState(!1);L.useEffect(()=>{if(!e)return;const b=t.current,k=vn(()=>s(Ot(b)));return()=>{k(),jn(b)}},[e]),L.useEffect(()=>{if(!e||!n||!r)return;let b=!0,k=null;const C=async()=>{if(document.visibilityState==="visible"){const A=await bn();b&&l(A)}b&&(k=setTimeout(C,wt))};return k=setTimeout(C,wt),()=>{b=!1,clearTimeout(k)}},[e,n,r]);const f=L.useCallback(async()=>{e&&await Sn(t.current)},[e]),p=L.useCallback(b=>{l(""),d(b)},[]);return{slot:t,here:n,live:a,show:f,watch:p}}function Rn({win:e}){return c.jsxs("div",{style:{marginTop:12},children:[c.jsx("div",{style:{fontFamily:me,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:"YOUR WINDOW (PRESS ▶ RUN, THEN USE IT HERE)"}),c.jsxs("div",{style:{border:`1.5px solid ${h.borderStrong}`,borderRadius:10,overflowX:"auto",overflowY:"hidden",background:"#eee",maxWidth:et+3,height:e.here?tt+16:"auto"},children:[!e.here&&c.jsx("div",{style:{padding:"16px 14px",fontSize:13.5,color:h.slate},children:"🪟 Your window opens here. The first window takes several seconds."}),c.jsx("div",{ref:e.slot,"data-java-window":!0})]})]})}function qn({title:e,width:t=300,height:n,children:s,caption:a,style:l}){return c.jsxs("figure",{style:{margin:0,maxWidth:"100%"},children:[c.jsxs("div",{style:{width:t,maxWidth:"100%",border:"1px solid #555",background:"#eee",boxShadow:"0 3px 10px rgba(22,41,74,.18)",fontFamily:"Arial, Helvetica, sans-serif",color:"#222"},children:[c.jsxs("div",{style:{background:"#5B9BD5",color:"#fff",fontSize:13,padding:"3px 6px",display:"flex",justifyContent:"space-between"},children:[c.jsx("span",{children:e}),c.jsx("span",{"aria-hidden":"true",children:"□ ×"})]}),c.jsx("div",{style:{height:n,position:"relative",overflow:"hidden",...l},children:s})]}),a&&c.jsx("figcaption",{style:{fontSize:12.5,color:h.muted,marginTop:4},children:a})]})}const Nn={background:"linear-gradient(#fff, #C9DBEE)",border:"1px solid #7A8A99",fontSize:13,fontWeight:700,color:"#333",padding:"4px 14px",fontFamily:"Arial, Helvetica, sans-serif",textAlign:"center"},Xn=({children:e,style:t,...n})=>c.jsx("div",{style:{...Nn,...t},...n,children:e});function Bt({style:e}){return c.jsx("div",{style:{fontSize:13.5,fontWeight:700,color:h.green,...e},children:"✓ Your program is saved."})}function $n({prog:e,passed:t,where:n="lesson"}){if(!e.available)return null;if(t)return e.accountSolved?c.jsx(Bt,{style:{marginTop:10}}):null;const{code:s,saved:a,status:l,starter:r}=e,d=l==="saving"?"Saving…":l==="error"?"Could not save just now. Your work is still on this computer: please try again in a minute.":l==="expired"?"Your sign-in has expired. Sign in again, then press Resume later.":a&&a.code===s?Nt(a.at):a||s!==r?"Changes not saved yet":"",f=l==="error"||l==="expired";return c.jsxs("div",{style:{marginTop:12,display:"flex",gap:12,alignItems:"flex-start",flexWrap:"wrap",background:ue(h.blue,"0C"),border:`1px solid ${ue(h.blue,"33")}`,borderRadius:10,padding:"10px 12px"},children:[c.jsx("button",{onClick:e.resume,disabled:l==="saving",style:{flex:"0 0 auto",padding:"9px 16px",borderRadius:8,border:`1.5px solid ${h.blue}`,background:h.card,color:h.blue,fontWeight:700,fontSize:14,cursor:l==="saving"?"wait":"pointer",fontFamily:"inherit"},children:"🔖 Resume later"}),c.jsxs("div",{style:{flex:"1 1 240px",minWidth:0},children:[c.jsxs("div",{style:{fontSize:13,color:h.slate,lineHeight:1.55},children:["Out of time, or stuck on an error? Resume later keeps this unfinished program in your account, just as it is now. Open this ",n," again on any computer, look for the error, and carry on from where you stopped."]}),d&&c.jsx("div",{role:"status",style:{marginTop:4,fontSize:12.5,fontWeight:700,color:f?h.red:l==="saving"?h.muted:a&&a.code===s?h.green:h.bronze},children:d})]})]})}const Dn=e=>{var t;return((t=e==null?void 0:e.error)==null?void 0:t.type)==="NeedsInput"?{...e,error:null,waiting:!0}:e},Mn=(e,t)=>({...e,stdout:((e==null?void 0:e.stdout)||"")+t+`
`,waiting:!1,pending:!0});function Wn({onSubmit:e}){const[t,n]=L.useState(""),s=L.useRef(null);return L.useEffect(()=>{var a;(a=s.current)==null||a.focus()},[]),c.jsx("input",{ref:s,value:t,onChange:a=>n(a.target.value),spellCheck:!1,autoComplete:"off","aria-label":"Type the input your program asks for, then press Enter",onKeyDown:a=>{a.key==="Enter"&&(a.preventDefault(),e(t))},style:{fontFamily:X,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.55,color:h.termText,caretColor:h.termText,background:"rgba(255,255,255,.08)",border:"none",borderBottom:"1px dashed #8EA0BF",outline:"none",padding:"0 4px",margin:0,width:"min(100%, 28ch)",verticalAlign:"baseline"}})}function Jn(){return c.jsx("div",{style:{color:"#8EA0BF",fontFamily:X,fontSize:12,marginTop:6},children:"⌨ Your program is waiting for input: type it above and press Enter."})}async function zn(e){try{return await navigator.clipboard.writeText(e),!0}catch{}try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}const He={type:{label:"TYPE IT",color:h.blue,verb:"Type this program yourself, then run it."},typeGaps:{label:"TYPE IT",color:h.blue,verb:"Type the missing ✎ lines yourself, then run it."},write:{label:"WRITE IT",color:h.green,verb:"Write the program from scratch."},fix:{label:"FIX IT",color:h.red,verb:"This code is broken. Run it, read the error, fix it."},complete:{label:"COMPLETE IT",color:h.purple,verb:"Fill in the missing part."},modify:{label:"MODIFY IT",color:h.orange,verb:"Change the working program to do something new."},make:{label:"MAKE IT",color:h.amber,verb:"Your own program, start to finish."},predict:{label:"TRACE IT",color:h.teal,verb:"Don't run it — read it the way Java would, then type exactly what it prints."}};function Pn({run:e,onInput:t,live:n}){var s,a,l,r;return e?c.jsxs(c.Fragment,{children:[(e.stdout||e.waiting)&&c.jsxs("pre",{style:{margin:0,fontFamily:X,fontSize:13.5,lineHeight:1.55,whiteSpace:"pre-wrap",color:h.termText},children:[e.stdout,e.waiting&&t&&c.jsx(Wn,{onSubmit:t})]}),e.waiting&&t&&c.jsx(Jn,{}),n&&c.jsx("pre",{"data-live":!0,style:{margin:0,fontFamily:X,fontSize:13.5,lineHeight:1.55,whiteSpace:"pre-wrap",color:h.termText},children:n}),!e.stdout&&!n&&e.gui&&!e.waiting&&!e.error&&c.jsx("div",{style:{color:"#8EA0BF",fontFamily:X,fontSize:13},children:"(nothing printed: look at your window below)"}),!e.stdout&&!e.gui&&!e.waiting&&!e.error&&!((s=e.images)!=null&&s.length)&&!((a=e.html)!=null&&a.length)&&c.jsx("div",{style:{color:"#8EA0BF",fontFamily:X,fontSize:13},children:"(the program ran but printed nothing)"}),(l=e.images)==null?void 0:l.map((d,f)=>c.jsx("img",{alt:`plot ${f+1}`,src:`data:image/png;base64,${d}`,style:{maxWidth:"100%",background:"#fff",borderRadius:6,marginTop:8}},f)),(r=e.html)==null?void 0:r.map((d,f)=>c.jsx("iframe",{title:`interactive chart ${f+1}`,srcDoc:d,sandbox:"allow-scripts",style:{width:"100%",height:420,border:0,background:"#fff",borderRadius:6,marginTop:8}},`h${f}`)),e.error&&c.jsx("pre",{style:{margin:e.stdout?"8px 0 0":0,fontFamily:X,fontSize:13,whiteSpace:"pre-wrap",color:h.termErr},children:e.error.type==="CompileError"?e.compileErrors.map(d=>`${e.className}.java:${d.line}: error: ${d.msg}`).join(`
`):e.trace||`Exception in thread "main" ${e.error.type}${e.error.line?` (line ${e.error.line})`:""}`})]}):c.jsx("div",{style:{color:"#8EA0BF",fontFamily:X,fontSize:13},children:"Output appears here when you press ▶ Run."})}function yt({c:e}){return c.jsxs("div",{style:{background:ue(h.red,"10"),border:`1px solid ${ue(h.red,"44")}`,borderRadius:10,padding:"12px 14px"},children:[c.jsxs("div",{style:{color:h.red,fontWeight:700,fontSize:14,marginBottom:4},children:["🩺 ",e.title]}),e.src&&c.jsxs("div",{style:{fontFamily:X,fontSize:13,background:h.card,border:`1px solid ${h.border}`,borderRadius:6,padding:"4px 8px",margin:"6px 0",color:h.text},children:[c.jsxs("span",{style:{color:h.muted},children:["line ",e.line,": "]}),e.src]}),c.jsx("div",{style:{color:h.slate,fontSize:13.5,lineHeight:1.6},children:e.body}),e.tip&&c.jsxs("div",{style:{color:h.text,fontSize:13.5,marginTop:6},children:["👉 ",e.tip]})]})}const _n=6e4,Hn=10;let At=Date.now(),xt=null;typeof window<"u"&&["keydown","pointerdown","pointermove","wheel","touchstart","scroll"].forEach(e=>window.addEventListener(e,()=>{At=Date.now()},{passive:!0,capture:!0}));const vt=()=>({secs:0,checks:0,runs:0,errors:[],lastFail:"",hints:0,solution:!1}),Un=e=>String(e??"").replace(/\s+/g," ").trim().slice(0,120);function Kn({code:e,lines:t}){const n=new Set(t);return e.split(`
`).map((s,a)=>c.jsxs("div",{style:n.has(a+1)?{background:ue(h.amber,"2E"),boxShadow:`inset 3px 0 0 ${h.amber}`,margin:"0 -12px",padding:"0 12px",fontWeight:600}:void 0,children:[s||" ",n.has(a+1)&&c.jsx("span",{style:{color:h.bronze,fontWeight:400},children:"   ✎"})]},a))}function Zn({spec:e,solved:t=!1,onPass:n,onReport:s,storageKey:a,unitId:l,exam:r}){var Y,te,K,be,se,it,at,ot,st;const d=(e.kind==="type"&&((Y=e.typeLines)!=null&&Y.length)?He.typeGaps:He[e.kind])||He.write,f=L.useMemo(()=>Wt(e),[e]),p=$t({unitId:r?"":l||"lesson",progId:e.id,starter:f,solved:t,oldKey:`fh-code:${a||e.id}`}),{code:b,setCode:k}=r||p,[C,A]=L.useState("idle"),[y,F]=L.useState(null),[R,W]=L.useState(""),[g,j]=L.useState(null),[S,E]=L.useState(null),[w,i]=L.useState(0),[o,u]=L.useState((r==null?void 0:r.hints)||0),[m,v]=L.useState(!1),x=Rt(),[B,I]=L.useState(""),J=async()=>{const M=await zn(e.solution);I(M?"Copied ✓":"Copy did not work: select the code and press Ctrl+C"),setTimeout(()=>I(""),2500)},[_,V]=L.useState(t),pe=L.useRef([]),ae=L.useRef(0),O=L.useRef({}),T=L.useRef(vt()),z=L.useRef(t),P=L.useRef(s);P.current=s,L.useEffect(()=>{var M;T.current.hints=Math.max(T.current.hints,o),(M=r==null?void 0:r.onHints)==null||M.call(r,o)},[o]),L.useEffect(()=>{m&&(T.current.solution=!0)},[m]),L.useEffect(()=>{const M=setInterval(()=>{!z.current&&xt===O.current&&document.visibilityState==="visible"&&Date.now()-At<_n&&(T.current.secs+=1)},1e3),H=()=>{var ke;const re=T.current;z.current||re.secs<Hn&&!re.checks&&!re.runs||((ke=P.current)==null||ke.call(P,{...re,errors:[...new Set(re.errors)].slice(0,8),solved:!1}),T.current={...vt(),hints:re.hints,solution:re.solution})},ne=()=>{document.visibilityState==="hidden"&&H()};return document.addEventListener("visibilitychange",ne),window.addEventListener("pagehide",H),()=>{clearInterval(M),document.removeEventListener("visibilitychange",ne),window.removeEventListener("pagehide",H),H()}},[]);const Z=()=>{xt=O.current};L.useEffect(()=>(Ze(),pn(A)),[]),L.useEffect(()=>{V(M=>M||t),t&&(z.current=!0)},[t]);const N=e.tests||[],ee=((te=N[0])==null?void 0:te.inputs)||[],Q=e.hints||[],Oe=!r&&e.solution&&(x||w>=Math.max(2,Q.length+1)),U=e.kind==="predict",oe=!!e.gui&&!U,ce=Ln(oe),Ie=async M=>{if(e.setup&&await Te(e.setup.code,{timeoutMs:6e3}),!oe)return Te(b,{inputs:M,timeoutMs:e.timeoutMs||4e3,onPhase:W});ce.watch(!1),await ce.show();const H=await Ft(b,{inputs:M,timeoutMs:e.timeoutMs||2e4,onPhase:W,gui:oe});return ce.watch(!0),{...H,gui:oe}},ye=L.useRef([]),xe=async M=>{if(y)return;const H=typeof M=="string";ye.current=H?[...ye.current,M]:[],F("run"),E(null),H?j(re=>Mn(re,M)):(ae.current++,T.current.runs++);const ne=Dn(await Ie(ye.current));ne.error&&(pe.current.push(ne.error.type),T.current.errors.push(ne.error.type)),j(ne),F(null),W("")},Ee=async()=>{if(y)return;F("check"),ae.current++,oe&&(ce.watch(!1),await ce.show());const{ok:M,items:H,coach:ne,first:re,errors:ke}=await An(e,b,{onPhase:W});if(pe.current.push(...ke),T.current.errors.push(...ke),j(re),E({ok:M,items:H,coach:ne}),F(null),W(""),M){if(!_){V(!0),z.current=!0;const le=T.current,we=n==null?void 0:n({attempts:le.checks+1,runs:le.runs,errors:[...new Set(le.errors)].slice(0,8),secs:le.secs,hints:le.hints,solution:le.solution},b),rt=b;r||Promise.resolve(we).then(lt=>p.markSolved(rt,lt&&lt.programSaved),()=>p.markSolved(rt))}}else{T.current.checks++;const le=H.find(we=>!we.ok);le&&(T.current.lastFail=Un(le.label+(le.msg?": "+le.msg:""))),i(we=>we+1),u(we=>Math.min(Q.length,Math.max(we,w)))}},D=L.useMemo(()=>g!=null&&g.error&&!S?Ye(g.error,b):null,[g,S]),$=(M,H="#fff",ne=!1)=>({padding:"10px 18px",borderRadius:8,border:"none",background:ne?h.borderStrong:M,color:H,fontWeight:700,fontSize:14,cursor:ne?"not-allowed":"pointer",fontFamily:"inherit"});return c.jsx("div",{onPointerDownCapture:Z,onKeyDownCapture:Z,onFocusCapture:Z,style:{background:h.card,border:`1.5px solid ${_?ue(h.green,"66"):h.border}`,borderRadius:14,padding:18,marginTop:18,boxShadow:"0 1px 0 rgba(22,41,74,.04)"},children:c.jsxs("div",{className:"fh-ex",children:[c.jsxs("div",{children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8,flexWrap:"wrap"},children:[c.jsx("span",{style:{fontFamily:me,fontSize:11,letterSpacing:1.2,fontWeight:700,color:"#fff",background:d.color,padding:"3px 8px",borderRadius:5},children:d.label}),_&&c.jsx("span",{style:{fontSize:12,fontWeight:700,color:h.green},children:"✓ Solved"})]}),c.jsx("div",{style:{fontSize:17,fontWeight:700,color:h.text,marginBottom:6},children:e.title}),c.jsx("div",{style:{fontSize:13,color:h.muted,marginBottom:10},children:d.verb}),c.jsx("div",{style:{fontSize:14.5,color:h.slate,lineHeight:1.65},children:e.task}),(e.show||U)&&c.jsxs("div",{style:{marginTop:12},children:[c.jsx("div",{style:{fontFamily:me,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:U?`TRACE THIS PROGRAM${(K=e.inputs)!=null&&K.length?` — THE USER TYPES ${e.inputs.map(M=>`"${M}"`).join(", ")}`:""}`:e.showLabel||((be=e.typeLines)!=null&&be.length?"TYPE THE ✎ LINES — DON'T COPY":"TYPE THIS — DON'T COPY")}),c.jsx("pre",{style:{margin:0,fontFamily:X,fontSize:14,lineHeight:1.6,background:h.surface,border:`1px dashed ${h.borderStrong}`,borderRadius:8,padding:"10px 12px",color:h.text,userSelect:"none",whiteSpace:"pre-wrap",overflowWrap:"anywhere",fontVariantLigatures:"none"},children:U?e.code:(se=e.typeLines)!=null&&se.length?c.jsx(Kn,{code:e.show,lines:e.typeLines}):e.show})]}),e.picture&&c.jsxs("div",{style:{marginTop:12},children:[c.jsx("div",{style:{fontFamily:me,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:"WHAT YOUR WINDOW SHOULD LOOK LIKE"}),e.picture]}),((it=N[0])==null?void 0:it.expect)!==void 0&&!((at=N[0])!=null&&at.hidden)&&c.jsxs("div",{style:{marginTop:12},children:[c.jsxs("div",{style:{fontFamily:me,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:[N[0].look?"WHAT THE CHECKER SHOULD SEE":"EXPECTED OUTPUT",ee.length?` (when the user types ${ee.map(M=>`"${M}"`).join(", ")})`:""]}),c.jsx("pre",{style:{margin:0,fontFamily:X,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.55,background:h.termBg,color:h.termText,borderRadius:8,padding:"10px 12px",whiteSpace:"pre-wrap"},children:ge(N[0].expect)||" "})]}),((ot=N[0])==null?void 0:ot.expect)===void 0&&e.expectNote&&c.jsxs("div",{style:{marginTop:12},children:[c.jsx("div",{style:{fontFamily:me,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:e.expectNote.label||"EXPECTED OUTPUT (ONE POSSIBLE ORDER: THREADS TAKE TURNS AS THE SCHEDULER DECIDES)"}),c.jsx("pre",{style:{margin:0,fontFamily:X,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.55,background:h.termBg,color:h.termText,borderRadius:8,padding:"10px 12px",whiteSpace:"pre-wrap"},children:e.expectNote.sample}),e.expectNote.note&&c.jsx("div",{style:{fontSize:13,color:h.slate,marginTop:4},children:e.expectNote.note})]}),Q.length>0&&c.jsxs("div",{style:{marginTop:14},children:[Q.slice(0,o).map((M,H)=>c.jsxs("div",{style:{background:ue(h.amber,"1A"),border:`1px solid ${ue(h.amber,"66")}`,borderRadius:8,padding:"8px 12px",fontSize:13.5,color:h.text,marginBottom:6,lineHeight:1.55},children:["💡 ",c.jsxs("strong",{children:["Hint ",H+1,":"]})," ",M]},H)),o<Q.length&&c.jsx("button",{onClick:()=>u(M=>M+1),disabled:w===0&&ae.current===0,style:{background:"none",border:"none",color:w===0&&ae.current===0?h.muted:h.bronze,fontWeight:700,fontSize:13,cursor:"pointer",padding:0,fontFamily:"inherit"},children:w===0&&ae.current===0?"💡 Hints unlock after your first try":`💡 I'm stuck — show hint ${o+1}`})]}),Oe&&!_&&c.jsx("div",{style:{marginTop:10},children:m?c.jsxs("div",{children:[x&&c.jsx(ct,{style:{marginTop:4}}),c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"6px 0 4px"},children:[c.jsx("div",{style:{fontFamily:me,fontSize:10.5,letterSpacing:1.2,color:h.bronze},children:U?"WHAT JAVA PRINTS — FIND WHERE YOUR TRACE WENT WRONG, THEN TYPE IT":"ONE CORRECT SOLUTION — STUDY IT, THEN TYPE IT"}),x&&c.jsx("button",{onClick:J,"data-copy-solution":!0,style:{marginLeft:"auto",padding:"4px 10px",borderRadius:7,border:`1.5px solid ${h.green}`,background:h.green,color:"#fff",fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit"},children:"📋 Copy"})]}),B&&c.jsx("div",{role:"status",style:{fontSize:12.5,fontWeight:700,color:B.startsWith("Copied")?h.green:h.red,marginBottom:4},children:B}),c.jsx("pre",{"data-solution":!0,style:{margin:0,fontFamily:X,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.6,background:h.surface,border:`1px dashed ${h.borderStrong}`,borderRadius:8,padding:"10px 12px",userSelect:x?"text":"none",cursor:x?"text":"default",whiteSpace:"pre-wrap",overflowWrap:"anywhere",color:h.text},children:e.solution})]}):c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[c.jsx("button",{onClick:()=>v(!0),style:{background:"none",border:"none",color:h.slate,fontSize:13,cursor:"pointer",textDecoration:"underline",padding:0,fontFamily:"inherit"},children:x&&w<Math.max(2,Q.length+1)?"Show solution":"Still stuck? Show one correct solution (you'll still type it)"}),x&&c.jsx(ct,{})]})})]}),c.jsxs("div",{style:{minWidth:0},children:[U&&c.jsx("div",{style:{fontFamily:me,fontSize:10.5,letterSpacing:1.2,color:h.bronze,marginBottom:4},children:"YOUR PREDICTION — TYPE THE OUTPUT, LINE BY LINE"}),c.jsx(qt,{value:b,onChange:k,onRun:U?Ee:()=>xe(),allowPaste:e.allowPaste||x,minLines:e.minLines||(U?4:6),members:!U&&Zt({unitId:l,exam:!!r,teacher:x})}),c.jsxs("div",{style:{display:"flex",gap:8,marginTop:10,flexWrap:"wrap",alignItems:"center"},children:[!U&&c.jsx("button",{onClick:()=>xe(),disabled:!!y||C==="failed",style:$(h.navy,"#fff",!!y),children:y==="run"?"Running…":"▶ Run"}),c.jsx("button",{onClick:Ee,disabled:!!y||C==="failed",style:$(h.green,"#fff",!!y),children:y==="check"?"Checking…":U?"✓ Check my prediction":"✓ Check my answer"}),(e.starter!==void 0||((st=e.typeLines)==null?void 0:st.length))&&b!==f&&c.jsx("button",{onClick:()=>{k(f),j(null),E(null)},style:{...$("transparent",h.slate),border:`1px solid ${h.border}`,fontWeight:600},children:"↺ Reset"}),c.jsxs("span",{style:{fontSize:12,color:h.muted,marginLeft:"auto"},children:[C==="loading"&&!y&&"⏳ Starting Java (the first visit takes about 30 s)…",y&&C!=="ready"&&"⏳ Waiting for Java to start…",y&&C==="ready"&&oe&&"⏳ Windows take a few seconds (longer the first time)…",C==="failed"&&c.jsx("span",{style:{color:h.red},children:"Java couldn't start — check your internet and reload."})]})]}),c.jsxs("div",{style:{marginTop:10,background:h.termBg,borderRadius:10,padding:"10px 14px",minHeight:70,maxHeight:340,overflow:"auto"},children:[c.jsx("div",{style:{fontFamily:me,fontSize:10,letterSpacing:1.4,color:"#8EA0BF",marginBottom:6},children:U?"JAVA'S OUTPUT":g!=null&&g.looked?"WHAT THE CHECKER SAW":"OUTPUT"}),U&&!g?c.jsx("div",{style:{color:"#8EA0BF",fontFamily:X,fontSize:13},children:"Java's real output appears here once your prediction is right."}):c.jsx(Pn,{run:g,onInput:U?null:xe,live:oe?ce.live:""})]}),oe&&c.jsx(Rn,{win:ce}),D&&c.jsx("div",{style:{marginTop:10},children:c.jsx(yt,{c:D})}),S&&c.jsx("div",{style:{marginTop:10},children:S.ok?c.jsxs("div",{style:{background:ue(h.green,"14"),border:`1.5px solid ${h.green}`,borderRadius:10,padding:"12px 14px",color:h.green,fontWeight:700,fontSize:14.5},children:["🎉 Correct! ",e.success||(U?"Your trace matches Java exactly.":"Every test passed."),p.available&&p.accountSolved&&c.jsx(Bt,{style:{marginTop:6}})]}):c.jsxs(c.Fragment,{children:[S.coach&&c.jsx(yt,{c:S.coach}),c.jsx("div",{style:{marginTop:S.coach?8:0,background:h.surface,border:`1px solid ${h.border}`,borderRadius:10,padding:"10px 14px"},children:S.items.map((M,H)=>c.jsxs("div",{style:{fontSize:13.5,color:M.ok?h.green:h.red,padding:"3px 0",lineHeight:1.55},children:[M.ok?"✓":"✗"," ",c.jsx("strong",{children:M.label}),M.msg?c.jsxs("span",{style:{color:h.slate},children:[" — ",M.msg]}):""]},H))})]})}),!r&&!(_&&(S!=null&&S.ok))&&c.jsx($n,{prog:p,passed:_})]})]})})}export{X as C,qn as F,me as M,$n as R,Bt as S,h as T,Rn as W,Te as a,qt as b,Ye as c,bt as d,Mn as e,Dn as f,Wn as g,Jn as h,zn as i,Zn as j,Xn as k,Yn as l,Zt as m,ge as n,pn as o,gn as p,Ft as r,Bn as s,ue as t,Ln as u,Ze as w};
