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

import com.basicSpring09.electronicCategories.model.Electronics;
import com.basicSpring09.electronicCategories.service.ElectronicsService;

@RestController
@RequestMapping("/electronic")
@CrossOrigin(origins = {
	    "http://localhost:5173",
	    "https://electronics-hub-alpha.vercel.app"
	})
public class ElectronicsController {

	@Autowired
	ElectronicsService eSer;
	
	@PostMapping("/saveEle")
	Electronics insertElectro(@RequestBody Electronics e) {
		return eSer.saveElectro(e);
	}

	@GetMapping("/get/id/{id}")
	Electronics getElectro(@PathVariable Integer id){
		return eSer.getElectro(id);
	}

	@GetMapping("/getAll")
	List<Electronics> getAllElectros(){
		return eSer.getAllElec();
	}

	@PutMapping("/update/id/{id}")
	Electronics updateElectro(@PathVariable Integer id, @RequestBody Electronics e){
		return eSer.updateElectro(id, e);
	}

	@DeleteMapping("/delete/id/{id}")
	String deleteElectro(@PathVariable Integer id){
		return eSer.deleteElectro(id);
	}
}
