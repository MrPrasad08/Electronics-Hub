package com.basicSpring09.electronicCategories.model;

import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "electronics")
@Setter
@Getter
public class Electronics {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	Integer elcId;
	       
	String elcName;
	Integer brandsCount;
	
	@OneToMany(mappedBy = "electronics") // one type = many brands
	@JsonIgnore
	public List<ElectronicsBrands> electronicsBrand = new ArrayList<>();
}
