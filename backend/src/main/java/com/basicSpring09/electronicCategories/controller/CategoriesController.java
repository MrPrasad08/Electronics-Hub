package com.basicSpring09.electronicCategories.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.basicSpring09.electronicCategories.model.Categories;
import com.basicSpring09.electronicCategories.service.CategoriesService;

@RestController
@RequestMapping("/categories")
@CrossOrigin(origins = {
	    "http://localhost:5173",
	    "https://electronics-hub-alpha.vercel.app"
	})
public class CategoriesController {
	@Autowired
	private CategoriesService cSer;

	@PostMapping("/saveCate")
	public Categories insertCategory(@RequestBody Categories c) {
		return cSer.saveCateg(c);
	}

	@GetMapping("/get/id/{id}")
	public Categories getCategory(@PathVariable Integer id) {
		return cSer.getCateg(id);
	}

	@GetMapping("/getAll")
	public List<Categories> getAllCategory() {
		return cSer.getAllCateg();
	}

	@PutMapping("/update/id/{id}")
	public Categories updateCategory(@PathVariable Integer id, @RequestBody Categories c) {
		return cSer.updateCateg(id, c);
	}

	@DeleteMapping("/delete/id/{id}")
	public String deleteCategory(@PathVariable Integer id) {
		return cSer.deleteCateg(id);
	}
}
