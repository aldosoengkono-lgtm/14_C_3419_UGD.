class VideoLesson {
    constructor(title, duration) {
        this.title = title;
        this.duration = duration;
        this.type = "Video";
    }

    info() {
        return `Video "${this.title}" (${this.duration} menit)`;
    }
}

class QuizLesson {
    constructor(title, questions) {
        this.title = title;
        this.questions = questions;
        this.type = "Quiz";
    }

    info() {
        return `Quiz "${this.title}" (${this.questions} soal)`;
    }
}

class LessonFactory {
    static createLesson(type, title, value) {
        type = type.toLowerCase();

        if (type === "video") {
            return new VideoLesson(title, value);
        } else if (type === "quiz") {
            return new QuizLesson(title, value);
        } else {
            throw new Error("Unknown lesson type!");
        }
    }
}

class CoursePlatform {
    constructor(name) {
        this.name = name;
        this.lessons = [];
        this.observers = [];
    }

    subscribe(observer) {
        this.observers.push(observer);
    }

    unsubscribe(observer) {
        this.observers = this.observers.filter(item => item !== observer);
    }

    publish(lesson) {
        this.lessons.push(lesson);

        for (let observer of this.observers) {
            observer.update(lesson, this);
        }
    }
}

class Student {
    constructor(name) {
        this.name = name;
        this.notifications = 0;
    }

    update(lesson, platform) {
        this.notifications++;

        console.log(
            `[Student ${this.name}] Materi baru di ${platform.name}: ${lesson.info()}`
        );
    }

    summary() {
        console.log(`${this.name} menerima ${this.notifications} notifikasi`);
    }
}

class Lecturer {
    constructor(name) {
        this.name = name;
    }

    update(lesson, platform) {
        console.log(
            `[Lecturer ${this.name}] Materi ${lesson.type} terbit (total materi: ${platform.lessons.length})`
        );
    }
}

let platform = new CoursePlatform("Pemrograman Web");

let ani = new Student("Ani");
let budi = new Student("Budi");
let lecturer = new Lecturer("Dr. Rina");

platform.subscribe(ani);
platform.subscribe(budi);
platform.subscribe(lecturer);

platform.publish(
    LessonFactory.createLesson("video", "Intro JS", 12)
);

platform.unsubscribe(budi);

platform.publish(
    LessonFactory.createLesson("quiz", "Closure", 5)
);

platform.publish(
    LessonFactory.createLesson("VIDEO", "Design Pattern", 20)
);

ani.summary();
budi.summary();

try {
    LessonFactory.createLesson("pdf", "Slide", 10);
} catch (error) {
    console.log("Error: " + error.message);
}