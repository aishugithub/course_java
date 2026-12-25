import{j as e}from"./index-CtHOPe_a.js";import{L as l}from"./Lesson-BGwfxeQk.js";import{T as a}from"./CodeExercise-BHfcbZHA.js";import{T as d}from"./lessonBits-DqEAO7zN.js";import{p as t,i as r,S as h,C as c,n as m,I as u}from"./traceBits-CnmeDddS.js";import"./programs-DUjQPbDE.js";const o=`import java.time.LocalDate;
import java.util.*;
import java.util.function.Predicate;
import java.util.stream.Collectors;

enum Item {
    TEA(15), DOSA(45), JUICE(30);

    private final int price;

    Item(int price) {
        this.price = price;
    }

    int price() {
        return price;
    }
}

record Order(LocalDate day, Item item, int count) {
    Order {
        if (count < 1) {
            throw new IllegalArgumentException("Bad count: " + count);
        }
    }

    int total() {
        return count * item.price();
    }
}

public class Main {
    static int sum(List<Order> orders, Predicate<Order> which) {
        return orders.stream().filter(which).mapToInt(Order::total).sum();
    }

    public static void main(String[] args) {
        LocalDate monday = LocalDate.of(2026, 1, 5);
        List<Order> orders = List.of(
            new Order(monday, Item.TEA, 40),
            new Order(monday.plusDays(1), Item.DOSA, 10),
            new Order(monday.plusDays(1), Item.TEA, 20),
            new Order(monday.plusDays(2), Item.JUICE, 12),
            new Order(monday.plusDays(5), Item.DOSA, 30));

        System.out.println("Week: " + sum(orders, o -> true));
        System.out.println("Weekend: " + sum(orders, o -> o.day().getDayOfWeek().getValue() >= 6));

        Map<Item, Integer> money = orders.stream()
            .collect(Collectors.groupingBy(Order::item, TreeMap::new, Collectors.summingInt(Order::total)));
        money.forEach((item, sum) -> System.out.println(item + " " + sum));

        Optional<Order> best = orders.stream().max(Comparator.comparingInt(Order::total));
        System.out.println("Best order: " + best.get().item() + " on " + best.get().day());
    }
}`,s=o.replace(`        System.out.println("Best order: " + best.get().item() + " on " + best.get().day());
`,`        System.out.println("Best order: " + best.get().item() + " on " + best.get().day());

        Map<LocalDate, Integer> perDay = orders.stream()
            .collect(Collectors.groupingBy(Order::day, TreeMap::new, Collectors.summingInt(Order::total)));
        perDay.forEach((day, sum) -> System.out.println(day.getDayOfWeek() + " " + sum));
`),p=s.replace(`orders.stream()
            .collect(Collectors.groupingBy(Order::day, TreeMap::new, Collectors.summingInt(Order::total)));
        perDay.forEach((day, sum) -> System.out.println(day.getDayOfWeek() + " " + sum));
`,`new TreeMap<>();   // group the orders by day
        // print the weekday and the money of each day
`),y={canteen:{id:"canteen",kind:"type",title:"The canteen report",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the canteen has the orders of one week. How much money came in, how much of it at the weekend, how much from each item, and which order was the best?"]}),show:o,typeLines:[6,20,28,34,38,47,50,53],solution:o,tests:[{expect:`Week: 3060
Weekend: 1350
TEA 900
DOSA 1800
JUICE 360
Best order: DOSA on 2026-01-10`}],requires:[{re:/enum\s+Item/,msg:"Item is an enum."},{re:/record\s+Order\s*\(/,msg:"Order is a record."}],timeoutMs:8e3,hints:["enum Item {  and  record Order(LocalDate day, Item item, int count) {","return orders.stream().filter(which).mapToInt(Order::total).sum();","groupingBy(Order::item, TreeMap::new, Collectors.summingInt(Order::total))  one pile for each item, the money of each pile added up."]},perDay:{id:"perDay",kind:"modify",title:"And day by day?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how much came in on each day? After the best order, print one line for every day that had orders, with the weekday and the money, such as ",e.jsx("code",{children:"MONDAY 600"}),". The days must be in the right order."]}),starter:p,solution:s,tests:[{expect:`Week: 3060
Weekend: 1350
TEA 900
DOSA 1800
JUICE 360
Best order: DOSA on 2026-01-10
MONDAY 600
TUESDAY 750
WEDNESDAY 360
SATURDAY 1350`}],timeoutMs:8e3,hints:["The same collector as for the items, but by Order::day.","Dates are Comparable, so a TreeMap with dates as keys is in the order of the calendar.",'perDay.forEach((day, sum) -> System.out.println(day.getDayOfWeek() + " " + sum));']}},n=y,g=[{label:"The Mission",kicker:"CAPSTONE",title:"A week in the canteen",blocks:[t("The canteen manager has a list of orders and four questions. In the Java of twenty years ago that was a program of 150 lines. With the tools of this module it is about 50. Each tool has its job:"),e.jsx(d,{head:["Tool","Its job here"],rows:[["enum Item","exactly three items, each with its price"],["record Order","one order: day, item, count. It checks itself and never changes."],["LocalDate","knows by itself which day is a Saturday"],["Predicate<Order>","one method sum for the week, the weekend, or anything else"],["stream, groupingBy","the money for each item in one line"],["Optional","the best order, if there is one"]]}),r("Small, clear types for the data (enum, record). Then streams that ask questions about it.")]},{label:"Walk Through It",kicker:"FOLLOW ONE QUESTION",title:"How much money came from each item?",blocks:[t("One line of code answers this. Follow what happens inside:"),e.jsx(h,{code:`orders.stream()
    .collect(Collectors.groupingBy(
        Order::item,
        TreeMap::new,
        Collectors.summingInt(Order::total)))`,steps:[{line:1,boxes:[{label:"orders",items:["TEA x 40","DOSA x 10","TEA x 20","JUICE x 12","DOSA x 30"]}],say:"Five orders lie on the belt."},{line:3,boxes:[{label:"piles",items:[["TEA","x 40, x 20"],["DOSA","x 10, x 30"],["JUICE","x 12"]],col:a.purple}],say:"`Order::item` says on which pile each order goes."},{line:4,boxes:[{label:"piles",items:[["TEA","x 40, x 20"],["DOSA","x 10, x 30"],["JUICE","x 12"]],col:a.purple}],say:"`TreeMap::new` makes the map. Enum constants are sorted in the order in which they are written: TEA, DOSA, JUICE."},{line:5,boxes:[{label:"money",items:[["TEA",900],["DOSA",1800],["JUICE",360]],col:a.green}],say:"`summingInt(Order::total)` adds up each pile. TEA: 40 x 15 + 20 x 15 = 900."}]}),t("And the weekend? The method `sum` receives the rule as a lambda:"),e.jsx(c,{options:[{label:"everything",code:"sum(orders, o -> true)",out:"3060",say:"Every order passes this test."},{label:"the weekend",code:"sum(orders, o -> o.day().getDayOfWeek().getValue() >= 6)",out:"1350",say:"Monday is 1, Saturday 6, Sunday 7."},{label:"only tea",code:"sum(orders, o -> o.item() == Item.TEA)",out:"900",say:"A new question, and the method sum needs no change."}]}),r("One method and many rules. That is what lambdas are for.")]},{label:"Code It",kicker:"THE FULL PROGRAM",title:"Write the report",blocks:[t("Type the key lines of the whole module, then answer one more question by yourself."),n.canteen,n.perDay,m("🚀",a.purple,"Upgrades to try on your own: read the orders from a file (Lesson 12.2); find the item that sold best at the weekend; build the report in a StringBuilder and save it."),r("If you can read this program without help, you can read the code that companies write today.")]},{label:"Interview Corner",kicker:"SAY IT ALOUD",title:"Ten questions about modern Java",blocks:[t("Answer aloud in two or three sentences, then compare."),e.jsx(u,{items:[{q:"What is a lambda expression?",a:"A short way to write a method without a name: parameters, arrow, body. It can be stored in a variable or handed to another method. It came with Java 8."},{q:"What is a functional interface?",a:"An interface with exactly one abstract method, such as Runnable, Comparator or Predicate. A lambda can stand for it. The annotation `@FunctionalInterface` lets the compiler check it."},{q:"Name four interfaces of java.util.function.",a:"Predicate tests (`test`), Function changes (`apply`), Consumer uses a value (`accept`), Supplier makes one (`get`)."},{q:"What is the difference between a Collection and a Stream?",a:"A collection stores items. A stream stores nothing: it carries the items through the stages once, and then it is used up. The original collection doesn't change."},{q:"What does it mean that streams are lazy?",a:"Stages such as filter and map do nothing until an end such as toList or count asks for a result. And then only as many items are worked on as are needed."},{q:"What is the difference between map and filter?",a:"filter takes a Predicate and lets some items through unchanged. map takes a Function and turns every item into something else."},{q:"Why Optional instead of null?",a:"The type itself says that there may be no value, so you can't forget that case so easily. `orElse` and `ifPresent` deal with it without a NullPointerException."},{q:"When do you use a record, and when a class?",a:"A record for pure data that doesn't change: you get the constructor, accessors, equals, hashCode and toString. A class when the object has a state that changes, or must extend another class."},{q:"Why is an enum better than int or String constants?",a:"The compiler allows only the listed values. An enum can also have fields and methods, works in a switch and can be compared safely with ==."},{q:"String, StringBuilder, StringBuffer?",a:"A String never changes. A StringBuilder changes in place and is the right one for text that grows in a loop. StringBuffer is the older twin with synchronized methods, for several threads, and it is slower."}]}),r("Whenever you can, finish your answer with a small example from a program you wrote. You have plenty now.")]}],w=[{q:"Why is Item an enum and not a String?",options:["Strings can't have prices in a map","Enums need less typing","Only real items can be written, and each one carries its price","Records can't hold Strings"],answer:2,explain:"A typing mistake doesn't compile, and the price belongs to the constant."},{q:"What does sum(orders, o -> o.count() > 15) calculate?",options:["The money of all orders with a count over 15","How many orders have a count over 15","The sum of the counts over 15","true or false"],answer:0,explain:"The rule chooses the orders, then their totals are added up."},{q:"A new Order(monday, Item.TEA, 0) is made. What happens?",options:["An order with 0 teas","null","A compile error","IllegalArgumentException"],answer:3,explain:"The compact constructor refuses it, so a wrong order can never exist."},{q:"In which order does a TreeMap<Item, Integer> print TEA, DOSA, JUICE?",options:["DOSA, JUICE, TEA","TEA, DOSA, JUICE","By price","In any order"],answer:1,explain:"Enums are compared by their place in the enum, not by the alphabet."}];function S(i){return e.jsx(l,{...i,unitId:"Unit15_9",crumb:"MODULE 15 › LESSON 15.9",title:"Capstone: The Canteen Report",sections:g,quiz:w,next:{title:"Module 15 complete! You have walked past the syllabus",text:"Collections, lambdas, streams, records: this is the Java of real projects. Now build something of your own."}})}export{y as EXERCISES,S as default};
