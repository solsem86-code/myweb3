package com.kh.book.controller;

import com.kh.book.service.BookService;
import com.kh.book.vo.BookVo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
public class BookController {

    @Autowired
    private BookService bookService;

    @GetMapping("/book")
    public String book() {
        return "book";
    }

    @PostMapping("/book")
    public String insertBook(BookVo vo, Model model) {
        model.addAttribute("title", vo.getTitle());
        model.addAttribute("price", vo.getPrice());
        model.addAttribute("author", vo.getAuthor());
        return "home";
    }

    @PostMapping("/book/update")
    public String updateBook(BookVo vo, Model model) {
        model.addAttribute("book", vo);
        return "updateResult";
    }

    @PostMapping("/book/delete")
    public String deleteBook(Long id, Model model) {
        System.out.println("삭제 요청 ID = " + id);
        model.addAttribute("id", id);
        return "deleteResult";
    }
}