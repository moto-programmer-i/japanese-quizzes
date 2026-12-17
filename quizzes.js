export class Option {
    /** 
     * 選択肢
     * @type{string}
     */
    o;
    /** 
     * 正解ならtrue
     * @type{boolean?}
     */
    c;
}
export class Question {
    /** 
     * @type{string}
     */
    q;
    /** 
     * @type{Option[]}
     */
    options;
    /** 
     * @type{string}
     */
    comment;
}

export class Level {
    /** 
     * @type{string}
     */
    level;
    /** 
     * @type{Question[]}
     */
    questions;
}

export class Result {
    /** 
     * @type{string}
     */
    question;
    /** 
     * @type{string}
     */
    answer;
    /** 
     * @type{boolean}
     */
    result;
}

export const LEVELS = [
    {
        level: "easy",
        questions: [
            {
                q: "ありがとう",
                options: [
                    {o: "Thank you.", c: true},
                    {o: "Good morning."}, 
                    {o: "Nice to meet you."}
                ],
                comment: "\"ありがとう\" and \"Thank you.\" have the exact same meaning."
            },
            {
                "q": "どうも。",
                "options": [
                    {o: "Thanks.", c: true},
                    {o: "Hi.", c: true},
                    {o: "Nice to meet you.", c: true}
                ],
                "comment": "Surprisingly, \"どうも。\" has many meanings!"
            },
            {
                "q": "どうも。3",
                "options": [
                    {o: "Thanks.", c: true},
                    {o: "Hi.", c: true},
                    {o: "Nice to meet you.", c: true}
                ],
                "comment": "Surprisingly, \"どうも。\" has many meanings!"
            },
            {
                "q": "どうも。4",
                "options": [
                    {o: "Thanks.", c: true},
                    {o: "Hi.", c: true},
                    {o: "Nice to meet you.", c: true}
                ],
                "comment": "Surprisingly, \"どうも。\" has many meanings!"
            },
            {
                "q": "どうも。5",
                "options": [
                    {o: "Thanks.", c: true},
                    {o: "Hi.", c: true},
                    {o: "Nice to meet you.", c: true}
                ],
                "comment": "Surprisingly, \"どうも。\" has many meanings!"
            },
            {
                "q": "どうも。6",
                "options": [
                    {o: "Thanks.", c: true},
                    {o: "Hi.", c: true},
                    {o: "Nice to meet you.", c: true}
                ],
                "comment": "Surprisingly, \"どうも。\" has many meanings!"
            }
        ]
    },
    {
        "level": "native",
        "questions": [
            {
                q: "ありがとう",
                options: [
                    {o: "Thank you.", c: true},
                    {o: "Good morning."}, 
                    {o: "Nice to meet you."}
                ],
                comment: "\"ありがとう\" and \"Thank you.\" have the exact same meaning."
            }
        ]
    }
];
