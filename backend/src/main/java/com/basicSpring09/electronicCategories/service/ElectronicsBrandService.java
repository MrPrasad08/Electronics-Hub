package com.basicSpring09.electronicCategories.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.basicSpring09.electronicCategories.model.ElectronicsBrands;

@Service
public interface ElectronicsBrandService {
	
	ElectronicsBrands saveElecBrand(ElectronicsBrands e);

	ElectronicsBrands updateElecBrand(Integer id, ElectronicsBrands e);

	String deleteElecBrand(Integer id);

	ElectronicsBrands getElecBrand(Integer id);

	List<ElectronicsBrands> getAllElecBrand();
}
