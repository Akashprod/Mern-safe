// .
// const str = "a_b a1b axb a\nb";
// const matches = str.match(/a.b/g);
// console.log(matches);

// const regularExpression = /../;
// const string = "a";

// console.log(regularExpression.test(string));
// console.log(string.match(regularExpression));

//^
// const str = "apple\nbanana\napricot";
// const result = str.match(/^a.*/gm);  // ['apple', 'apricot']
// console.log(result);

// const regularExpression = /^ab/;
// const string = "cab";

// console.log(regularExpression.test(string));
// console.log(string.match(regularExpression));

//$
// const str = "hello\nworld\nnice!";
// const result = str.match(/!$/gm);  // ['!']
// console.log(result);

// const regularExpression = /ab$/;
// const string = "aab";

// console.log(regularExpression.test(string));
// console.log(string.match(regularExpression));

//*
// const str = "helloooo";
// const match = str.match(/lo*/);  // Matches 'loooo' (l followed by 0+ o's)
// console.log(match);  // 'loooo'

// const regularExpression = /ma*n/;
// const string = "woman";

// console.log(regularExpression.test(string));
// console.log(string.match(regularExpression));

//+
// const regularExpression = /ma+n/;
// const string = "main";

// console.log(regularExpression.test(string));
// console.log(string.match(regularExpression));

//?
// const regularExpression = /ma?n/;
// const string = "mann";

// console.log(regularExpression.test(string));
// console.log(string.match(regularExpression));

//{}
// const regularExpression = /a{2,3}/;
// const string = "aaabc daaaat";

// console.log(regularExpression.test(string));
// console.log(string.match(regularExpression));

//[]
// const regularExpression = /[abc]/;
// const string = "abc de ca";

// console.log(regularExpression.test(string));
// console.log(string.match(regularExpression));

// const regularExpression = /[1-5]/;
// const string = "7";

// console.log(regularExpression.test(string));
// console.log(string.match(regularExpression));

// const regularExpression = /[^a-d]/;
// const string = "r";

// console.log(regularExpression.test(string));
// console.log(string.match(regularExpression));

// |
// const regularExpression = /a|b/;
// const string = "c";

// console.log(regularExpression.test(string));
// console.log(string.match(regularExpression));

//()
// const regularExpression = /(ab)+/;
// const string = "aabb";

// console.log(regularExpression.test(string));
// console.log(string.match(regularExpression));

// const regularExpression = /\$a/;
// const string = "as$as";

// console.log(regularExpression.test(string));
// console.log(string.match(regularExpression));

//combinations
// const regularExpression = /[0-9]{2,4}/;
// const string = "acv15";

// console.log(regularExpression.test(string));
// console.log(string.match(regularExpression));

//email address validation
/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/
