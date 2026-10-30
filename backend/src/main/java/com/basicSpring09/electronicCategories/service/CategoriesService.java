package com.basicSpring09.electronicCategories.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.basicSpring09.electronicCategories.model.Categories;

@Service
public interface CategoriesService {

	Categories saveCateg(Categories e);

	Categories updateCateg(Integer id, Categories e);

	String deleteCateg(Integer id);

	Categories getCateg(Integer id);

	List<Categories> getAllCateg();
}
