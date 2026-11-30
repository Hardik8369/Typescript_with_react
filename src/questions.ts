export type Category = "food" | "india" | "animals" | "world" | "fun"
export type CategoryChoice = Category | "all"

export interface Question {
    question: string
    answer: string
    category: Category
}

export const categoryList: { id: Category; label: string; emoji: string }[] = [
    { id: "food", label: "Food", emoji: "🍛" },
    { id: "india", label: "India", emoji: "🇮🇳" },
    { id: "animals", label: "Animals", emoji: "🐘" },
    { id: "world", label: "World", emoji: "🌍" },
    { id: "fun", label: "Fun", emoji: "🎮" },
]

// Rules for answers: lowercase, a single word, letters a-z only (no spaces, numbers or hyphens)
export const questions: Question[] = [
    // Food
    { category: "food", question: "Which spiral-shaped orange sweet is deep-fried and soaked in sugar syrup?", answer: "jalebi" },
    { category: "food", question: "Which round, soft sweet is made from milk solids and served in sugar syrup?", answer: "gulabjamun" },
    { category: "food", question: "Which triangular fried snack is stuffed with spiced potatoes?", answer: "samosa" },
    { category: "food", question: "Which thin, crispy South Indian crepe is made from fermented rice and lentil batter?", answer: "dosa" },
    { category: "food", question: "Which Indian flatbread is traditionally baked in a tandoor?", answer: "naan" },
    { category: "food", question: "Which sweet or salty yogurt drink is popular across India?", answer: "lassi" },
    { category: "food", question: "Which spiced milk tea is India's favourite hot drink?", answer: "chai" },
    { category: "food", question: "Which is the world's most expensive spice, made from crocus flowers?", answer: "saffron" },
    { category: "food", question: "Which fruit is called the king of fruits in India?", answer: "mango" },
    { category: "food", question: "Which Italian dish has a flat base topped with cheese and sauce?", answer: "pizza" },
    { category: "food", question: "Which fruit is said to keep the doctor away if you eat one a day?", answer: "apple" },

    // India
    { category: "india", question: "Which city is known as the Silicon Valley of India?", answer: "bengaluru" },
    { category: "india", question: "Which city is known as the Pink City of Rajasthan?", answer: "jaipur" },
    { category: "india", question: "Which city is called the City of Joy?", answer: "kolkata" },
    { category: "india", question: "Which white marble monument in Agra was built by Shah Jahan?", answer: "tajmahal" },
    { category: "india", question: "Which festival of lights is celebrated with diyas and fireworks?", answer: "diwali" },
    { category: "india", question: "Which festival is celebrated by throwing colours at each other?", answer: "holi" },
    { category: "india", question: "Which Indian state is famous for its backwaters and houseboats?", answer: "kerala" },
    { category: "india", question: "Which is the national bird of India?", answer: "peacock" },
    { category: "india", question: "Which is the national animal of India?", answer: "tiger" },
    { category: "india", question: "What is the currency of India called?", answer: "rupee" },
    { category: "india", question: "Who is known as the Father of the Nation in India?", answer: "gandhi" },
    { category: "india", question: "Which is the longest river in India?", answer: "ganga" },

    // Animals
    { category: "animals", question: "Which animal is called the ship of the desert?", answer: "camel" },
    { category: "animals", question: "Which is the largest land animal?", answer: "elephant" },
    { category: "animals", question: "Which is the fastest land animal?", answer: "cheetah" },
    { category: "animals", question: "Which sea creature has eight arms?", answer: "octopus" },
    { category: "animals", question: "Which is the largest bird, and it cannot fly?", answer: "ostrich" },
    { category: "animals", question: "Which insect makes honey?", answer: "bee" },

    // World
    { category: "world", question: "Which planet is known as the Red Planet?", answer: "mars" },
    { category: "world", question: "Which is the largest planet in our solar system?", answer: "jupiter" },
    { category: "world", question: "Which gas do humans need to breathe in to survive?", answer: "oxygen" },
    { category: "world", question: "Which is the largest ocean on Earth?", answer: "pacific" },
    { category: "world", question: "Which is the tallest mountain in the world?", answer: "everest" },
    { category: "world", question: "Which metal is liquid at room temperature?", answer: "mercury" },
    { category: "world", question: "Which is the hardest natural substance?", answer: "diamond" },
    { category: "world", question: "Which is the smallest continent?", answer: "australia" },

    // Fun
    { category: "fun", question: "Which sport is Sachin Tendulkar famous for?", answer: "cricket" },
    { category: "fun", question: "Which board game has a king, queen and 64 squares?", answer: "chess" },
    { category: "fun", question: "Which instrument has black and white keys?", answer: "piano" },
]