package com.kh.book.mapper;

import com.kh.book.vo.BookVo;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface BookMapper {

    int insertBook(BookVo vo);

    int updateBook(BookVo vo);

    int deleteBook(@Param("id") Long id);

    List<BookVo> getList();
}