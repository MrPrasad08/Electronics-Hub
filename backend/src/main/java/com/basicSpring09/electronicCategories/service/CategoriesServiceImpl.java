package com.basicSpring09.electronicCategories.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.basicSpring09.electronicCategories.model.Categories;
import com.basicSpring09.electronicCategories.repository.CategoriesRepo;

@Service
public class CategoriesServiceImpl implements CategoriesService {

	@Autowired
	CategoriesRepo repo;

	@Override
	public Categories saveCateg(Categories e) {
		// TODO Auto-generated method stub
		return repo.save(e);
	}

	@Override
	public Categories updateCateg(Integer id, Categories e) {
		// TODO Auto-generated method stub
		Categories oldCat = getCateg(id);
		oldCat.setModel(e.getModel());
		oldCat.setElc(e.getElc());
		oldCat.setElcBrand(e.getElcBrand());
		
		return repo.save(oldCat);
	}

	@Override
	public String deleteCateg(Integer id) {
		// TODO Auto-generated method stub
		repo.deleteById(id);
		return "Deleted Successfull!!";
	}

	@Override
	public Categories getCateg(Integer id) {
		// TODO Auto-generated method stub
		return repo.findById(id).get();
	}

	@Override
	public List<Categories> getAllCateg() {
		// TODO Auto-generated method stub
		return repo.findAll();
	}

}
