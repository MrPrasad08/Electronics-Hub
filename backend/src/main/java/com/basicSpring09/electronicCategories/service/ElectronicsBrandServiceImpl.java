package com.basicSpring09.electronicCategories.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.basicSpring09.electronicCategories.model.ElectronicsBrands;
import com.basicSpring09.electronicCategories.repository.ElectronicsBrandRepo;

@Service
public class ElectronicsBrandServiceImpl implements ElectronicsBrandService {

	@Autowired
	ElectronicsBrandRepo repo;
	
	@Override
	public ElectronicsBrands saveElecBrand(ElectronicsBrands e) {
		// TODO Auto-generated method stub
		return repo.save(e);
	}

	@Override
	public ElectronicsBrands updateElecBrand(Integer id, ElectronicsBrands e) {
		// TODO Auto-generated method stub
		
		ElectronicsBrands oldEb = getElecBrand(id);
		oldEb.setBrandName(e.getBrandName());
		oldEb.setQuantity(e.getQuantity());
		oldEb.setElectronics(e.getElectronics());
		
		return repo.save(oldEb);
	}

	@Override
	public String deleteElecBrand(Integer id) {
		// TODO Auto-generated method stub
		repo.deleteById(id);
		return "Deleted Successfull";
	}

	@Override
	public ElectronicsBrands getElecBrand(Integer id) {
		// TODO Auto-generated method stub
		return repo.findById(id).orElseThrow( () -> new RuntimeException("Deleted"));
	}

	@Override
	public List<ElectronicsBrands> getAllElecBrand() {
		// TODO Auto-generated method stub
		return repo.findAll();
	}

}
