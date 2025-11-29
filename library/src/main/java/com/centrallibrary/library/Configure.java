package com.centrallibrary.library;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.centrallibrary.library.Repositories.BookRepository;
import com.centrallibrary.library.Repositories.MemberRepository;
import com.centrallibrary.library.Repositories.StaffRepository;
import com.centrallibrary.library.models.Book;
import com.centrallibrary.library.models.Member;
import com.centrallibrary.library.models.Staff;
import com.github.javafaker.Faker;

import lombok.AllArgsConstructor;
@Component
@AllArgsConstructor
public class Configure implements CommandLineRunner{
	
	    private final MemberRepository mr;
	    private final StaffRepository sr;
	    private final BookRepository br;
	    private final PasswordEncoder passwordEncoder;
	    @Override
	    public void run(String... args) {
	  
	        for(int i=0;i<10;i++) {
	        	Faker f=new Faker();
	        	var member=Member.builder()
	        			.name(f.name().name())
	        			.email(f.name()+"@gmail.com")
	        			.phone(f.phoneNumber().phoneNumber())
	        			.address(f.address().fullAddress())
	        			.password(passwordEncoder.encode(""))
	        			.build();
	        	mr.save(member);
	        			
	        }
	        for(int i=0;i<10;i++) {
	        	Faker f=new Faker();
	        	var member=Staff.builder()
	        			.name(f.name().name())
	        			.email(f.name()+"@gmail.com")
	        			.phone(f.phoneNumber().phoneNumber())
	        			.password(passwordEncoder.encode(""))
	        			.position(f.superhero().name())
	        			.build();
	        	sr.save(member);
	        	
	        }
	        var staff=Staff.builder()
        			.name("chandu")
        			.email("chandu@gmail.com")
        			.phone("9392332212")
        			.password(passwordEncoder.encode("chandu@123"))
        			.position("hod")
        			.build();
        	sr.save(staff);
	        for(int i=0;i<10;i++) {
	        	Faker f=new Faker();
	        	var member=Book.builder()
	        			.title(f.book().title())
	        			.author(f.book().author())
	        			.publisher(f.book().publisher())
	        			.year(f.number().randomDigitNotZero())
	        			.build();
	        	br.save(member);
	        	
	        }
	    }

}
