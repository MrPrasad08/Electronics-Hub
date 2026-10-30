package com.basicSpring09.electronicCategories.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.basicSpring09.electronicCategories.model.Electronics;

@Repository
public interface ElectronicsRepo extends JpaRepository<Electronics, Integer>{
	
}
