package com.basicSpring09.electronicCategories.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.basicSpring09.electronicCategories.model.Electronics;
import com.basicSpring09.electronicCategories.repository.ElectronicsRepo;

@Service
public class ElectronicsServiceImpl implements ElectronicsService {

	@Autowired
	ElectronicsRepo repo;
	
	@Override
	public Electronics saveElectro(Electronics e) {
		return repo.save(e);
	}

	@Override
	public Electronics updateElectro(Integer id, Electronics e) {
		// TODO Auto-generated method stub
		Electronics oldEle = getElectro(id);
		oldEle.setElcName(e.getElcName());
		oldEle.setBrandsCount(e.getBrandsCount());
		
		return repo.save(oldEle);
	}

	@Override
	public String deleteElectro(Integer id) {
		// TODO Auto-generated method stub
		repo.deleteById(id);
		return "Deleted Successfully!!";
	}

	@Override
	public Electronics getElectro(Integer id) {
		// TODO Auto-generated method stub
		return repo.findById(id).orElseThrow( () -> new RuntimeException("Not Found"));
	}

	@Override
	public List<Electronics> getAllElec() {
		// TODO Auto-generated method stub
		return repo.findAll();
	}

}
