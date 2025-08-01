import { fireEvent, render, screen } from "@testing-library/react";
import '@testing-library/jest-dom'
import { describe, it, expect, beforeEach } from "vitest";
import App from "../App";
import userEvent from "@testing-library/user-event";
import TodoWrapper from "../components/TodoWrapper";
import Todos from "../components/Todos";


describe('Que en la pantalla aparezca el texto', () => {
    beforeEach(() => { render(<App />) })

    it('Aparece: Get things Done !', () => {
        expect(screen.getByText(/Get Things Done !/i)).toBeInTheDocument();
    });
    it('Aparece: What is the task today', () => {
        expect(screen.getByPlaceholderText("What is the task today ?")).toBeInTheDocument();
    });
    it('Aparece: Add todo', () => {
        expect(screen.getByRole('button', { name: /Add todo/i })).toBeInTheDocument();
    });



});

describe('Que la lista de tareas cumpla con los atrubutos marcados', () => {
    beforeEach(() => { render(<App />) })


    it('La lista renderiza 3 elementos'), async () => {
        const lista_todo = await screen.getAllByTestId("lista")
        expect(lista_todo.tohavelenght(3))
    }
    
    it('La lista encuentra "cook", "javascript", "coffee"'), async () => {
        const lista_todo = await screen.getAllByTestId("lista")
        expect(lista_todo.tohavelenght(3))
        expect(screen.getByText(/cook/i),screen.getByText(/javascript/i), screen.getByText(/coffee/i)).toBeInTheDocument();
    };
    
});

describe('Realiza una insercion de ideas y que aparezca en el documento', () => {
    
    it('Introduciendo ideas y apareciendolas'), async () => {
        const agregandotexto = await screen.getByPlaceholderText("What is the task today ?")
        const picandoboton = await screen.getByRole('button', {name: /Add Todo/})
        fireEvent.type(agregandotexto, "Ideas")
        fireEvent.click(picandoboton)
        expect(screen.findByText("/ideas/")).toBeInTheDocument()
    }

        
})

