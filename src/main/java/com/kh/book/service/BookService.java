package com.kh.book.service;

import com.kh.book.mapper.BookMapper;
import com.kh.book.vo.BookVo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookService {

    @Autowired
    private BookMapper bookMapper;

    public int insertBook(BookVo vo){
        return bookMapper.insertBook(vo);
    }

    public List<BookVo> getList(){
        return bookMapper.getList();
    }

    public int updateBook(BookVo vo){
        return bookMapper.updateBook(vo);
    }

    public int deleteBook(Long id){
        return bookMapper.deleteBook(id);
    }
}