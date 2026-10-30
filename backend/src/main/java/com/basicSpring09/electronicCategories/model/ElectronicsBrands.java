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
@Table(name = "elcBrands")
@Setter
@Getter
public class ElectronicsBrands {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	Integer bId;

	String brandName;
	Integer quantity;

	@ManyToOne // Many brands = one electronic type
	@JoinColumn(name = "electronicId", referencedColumnName = "elcId")
	@JsonProperty
	Electronics electronics;

}
