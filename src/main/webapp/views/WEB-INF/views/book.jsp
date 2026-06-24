<%@ page contentType="text/html;charset=UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<!doctype html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>도서 관리</title>
</head>

<body>

<h1>📚 도서 등록</h1>

<form action="/book" method="post">

    <input type="text" name="id" placeholder="번호">
    <br><br>

    <input type="text" name="title" placeholder="제목">
    <br><br>

    <input type="text" name="author" placeholder="저자">
    <br><br>

    <input type="number" name="price" placeholder="가격">
    <br><br>

    <button type="submit">등록</button>

</form>

<hr>

<h1>📋 도서 목록</h1>

<table border="1">

    <tr>
        <th>ID</th>
        <th>제목</th>
        <th>저자</th>
        <th>가격</th>
        <th>수정</th>
        <th>삭제</th>
    </tr>

    <c:forEach var="book" items="${list}">
        <tr>

            <!-- ID -->
            <td>${book.id}</td>

            <!-- 수정 -->
            <td>
                <form action="/book/update" method="post">

                    <input type="hidden" name="id" value="${book.id}">

                    <input type="text" name="title" value="${book.title}">
            </td>

            <td>
                <input type="text" name="author" value="${book.author}">
            </td>

            <td>
                <input type="number" name="price" value="${book.price}">
            </td>

            <td>
                    <button type="submit">수정</button>
                </form>
            </td>

            <!-- 삭제 -->
            <td>
                <form action="/book/delete" method="post">
                    <input type="hidden" name="id" value="${book.id}">
                    <button type="submit">삭제</button>
                </form>
            </td>

        </tr>
    </c:forEach>

</table>

</body>
</html>