package com.basicSpring09.electronicCategories.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.basicSpring09.electronicCategories.model.ElectronicsBrands;
import com.basicSpring09.electronicCategories.service.ElectronicsBrandService;

@RestController
@RequestMapping("/elecBrands")
@CrossOrigin(origins = {
	    "http://localhost:5173",
	    "https://electronics-hub-alpha.vercel.app"
	})
public class ElectronicBrandsController {

	@Autowired
	ElectronicsBrandService eBSer;
	
	@PostMapping("/saveEB")
	ElectronicsBrands insertElecBrand(@RequestBody ElectronicsBrands eb) {
		return eBSer.saveElecBrand(eb);
	}

	@GetMapping("/getEB/id/{id}")
	ElectronicsBrands getElecBrand(@PathVariable Integer id) {
		return eBSer.getElecBrand(id);
	}

	@GetMapping("/getAll")
	List<ElectronicsBrands> getAllElecBrand() {
		return eBSer.getAllElecBrand();

	}

	@PutMapping("/updateEB/id/{id}")
	ElectronicsBrands updateElecBrand(@PathVariable Integer id, @RequestBody ElectronicsBrands eb) {
		return eBSer.updateElecBrand(id, eb);
	}

	@DeleteMapping("/delete/id/{id}")
	void deleteElecBrand(@PathVariable Integer id) {
		eBSer.deleteElecBrand(id);
	}

}
