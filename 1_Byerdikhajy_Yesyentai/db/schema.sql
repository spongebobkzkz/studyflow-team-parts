CREATE TABLE IF NOT EXISTS courses (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    credits INTEGER NOT NULL CHECK (credits > 0)
);

CREATE TABLE IF NOT EXISTS assignments (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    deadline DATE NOT NULL,
    status TEXT NOT NULL DEFAULT 'not started'
        CHECK (status IN ('not started', 'in progress', 'done')),
    course_id INTEGER NOT NULL REFERENCES courses(id)
);

INSERT INTO courses (name, credits) VALUES
    ('Web Technologies 2', 5),
    ('Operating Systems', 5),
    ('Computational Mathematics', 5)
ON CONFLICT (name) DO NOTHING;
