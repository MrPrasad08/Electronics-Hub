package com.basicSpring09.electronicCategories.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.basicSpring09.electronicCategories.model.Electronics;

@Service
public interface ElectronicsService {

	Electronics saveElectro(Electronics e);

	Electronics updateElectro(Integer id, Electronics e);

	String deleteElectro(Integer id);

	Electronics getElectro(Integer id);

	List<Electronics> getAllElec();
}
