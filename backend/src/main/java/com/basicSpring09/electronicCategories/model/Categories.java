package com.basicSpring09.electronicCategories.model;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "categories")
@Setter
@Getter
public class Categories {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	Integer cId;
	
	String model;
	
	@ManyToOne
	@JoinColumn(name="brandId", referencedColumnName = "bId")
	@JsonProperty
	ElectronicsBrands elcBrand;
	
	@ManyToOne
	@JoinColumn(name="electronicId", referencedColumnName = "elcId")
	@JsonProperty
	Electronics elc;
	
}
